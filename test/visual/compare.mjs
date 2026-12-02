/**
 * Compares two screenshots pixel by pixel.
 */

import fs from 'fs';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

// Color of the changed pixels in the image of the differences.
const DIFF_COLOR = [255, 0, 0];

/**
 * Compare two screenshots, and write an image of the differences.
 *
 * No differences are tolerated, not even of anti-aliased pixels at the
 * edges of text and shapes, as both screenshots are taken with the same
 * browser on the same machine. Most pixels of small text are anti-aliased,
 * so ignoring them would miss e.g. a changed text color.
 *
 * @param {string} basePath
 * @param {string} headPath
 * @param {string=} diffPath
 *     Where to write the image of the differences, if there are any.
 *
 * @returns {object}
 *     The number of changed pixels, the share of them in percent, and the
 *     area which contains them, or the sizes if they differ.
 */
export function compare(basePath, headPath, diffPath) {
  const base = PNG.sync.read(fs.readFileSync(basePath));
  const head = PNG.sync.read(fs.readFileSync(headPath));
  if (base.width != head.width || base.height != head.height) {
    return {
      changedPixels: null,
      sizes: [`${base.width}x${base.height}`, `${head.width}x${head.height}`],
    };
  }

  const { width, height } = base;
  const diff = new PNG({ width, height });
  const changedPixels = pixelmatch(base.data, head.data, diff.data, width, height, {
    threshold: 0,
    includeAA: true,
    alpha: 0.2,
    diffColor: DIFF_COLOR,
  });
  if (!changedPixels) {
    return { changedPixels: 0, percent: 0, area: null };
  }

  // The area which contains all changed pixels.
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      if (diff.data[index] == DIFF_COLOR[0] &&
          diff.data[index + 1] == DIFF_COLOR[1] &&
          diff.data[index + 2] == DIFF_COLOR[2]) {
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
  }

  if (diffPath) {
    fs.writeFileSync(diffPath, PNG.sync.write(diff));
  }
  return {
    changedPixels,
    percent: changedPixels / (width * height) * 100,
    area: right < 0 ? null : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 },
  };
}
