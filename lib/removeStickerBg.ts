/**
 * Client-side lightweight sticker background removal.
 * Uses an HTML5 Canvas offscreen edge flood-fill (BFS) to identify and clear
 * solid/near-solid background colors from image boundaries while preserving
 * interior light/white details (like white petals, highlights, or teeth).
 */

export async function removeStickerBg(
  dataUrl: string,
  tolerance: number = 46
): Promise<string> {
  // Return untouched if invalid or not an image
  if (!dataUrl || !dataUrl.startsWith("data:image")) {
    return dataUrl;
  }

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      try {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;

        if (!width || !height) {
          return resolve(dataUrl);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          return resolve(dataUrl);
        }

        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;

        // Sample corner alpha values to detect if image is already transparent
        const cornerIndices = [
          0, // top-left
          (width - 1) * 4, // top-right
          (height - 1) * width * 4, // bottom-left
          ((height - 1) * width + (width - 1)) * 4, // bottom-right
        ];

        let transparentCorners = 0;
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let opaqueCorners = 0;

        for (const idx of cornerIndices) {
          const alpha = data[idx + 3];
          if (alpha < 25) {
            transparentCorners++;
          } else {
            sumR += data[idx];
            sumG += data[idx + 1];
            sumB += data[idx + 2];
            opaqueCorners++;
          }
        }

        // If at least 2 corners are already transparent, assume it's already a transparent PNG
        if (transparentCorners >= 2 || opaqueCorners === 0) {
          return resolve(dataUrl);
        }

        // Baseline background color from average of opaque corners
        const bgR = Math.round(sumR / opaqueCorners);
        const bgG = Math.round(sumG / opaqueCorners);
        const bgB = Math.round(sumB / opaqueCorners);

        const tolSq = tolerance * tolerance;
        const featherDist = 16;
        const maxTolSq = (tolerance + featherDist) ** 2;

        const totalPixels = width * height;
        const visited = new Uint8Array(totalPixels);
        const queue = new Int32Array(totalPixels);
        let head = 0;
        let tail = 0;

        // Helper to check pixel against background color and enqueue if matching
        const checkAndSeed = (x: number, y: number) => {
          const pIdx = y * width + x;
          if (visited[pIdx]) return;

          const offset = pIdx * 4;
          const a = data[offset + 3];
          if (a < 20) {
            visited[pIdx] = 1;
            return;
          }

          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          const sqDist = (r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2;

          if (sqDist <= tolSq) {
            visited[pIdx] = 1;
            queue[tail++] = pIdx;
          }
        };

        // Seed with all perimeter pixels (top, bottom, left, right borders)
        for (let x = 0; x < width; x++) {
          checkAndSeed(x, 0);
          checkAndSeed(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
          checkAndSeed(0, y);
          checkAndSeed(width - 1, y);
        }

        // If no perimeter pixels match the background, don't alter the image
        if (tail === 0) {
          return resolve(dataUrl);
        }

        // BFS edge flood-fill
        while (head < tail) {
          const pIdx = queue[head++];
          const x = pIdx % width;
          const y = (pIdx / width) | 0;

          // Clear connected background pixel to fully transparent
          data[pIdx * 4 + 3] = 0;

          // 4-connected neighbors
          const neighbors = [
            x > 0 ? pIdx - 1 : -1,
            x < width - 1 ? pIdx + 1 : -1,
            y > 0 ? pIdx - width : -1,
            y < height - 1 ? pIdx + width : -1,
          ];

          for (let i = 0; i < 4; i++) {
            const nIdx = neighbors[i];
            if (nIdx === -1 || visited[nIdx]) continue;

            const nOffset = nIdx * 4;
            const a = data[nOffset + 3];

            if (a < 20) {
              visited[nIdx] = 1;
              continue;
            }

            const r = data[nOffset];
            const g = data[nOffset + 1];
            const b = data[nOffset + 2];
            const sqDist = (r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2;

            if (sqDist <= tolSq) {
              visited[nIdx] = 1;
              queue[tail++] = nIdx;
            } else if (sqDist <= maxTolSq) {
              // Edge feathering for smoother anti-aliasing on borders
              const dist = Math.sqrt(sqDist);
              const ratio = (dist - tolerance) / featherDist; // 0 (edge) -> 1 (inner)
              data[nOffset + 3] = Math.round(data[nOffset + 3] * Math.max(0, Math.min(1, ratio)));
              visited[nIdx] = 1;
            }
          }
        }

        // Put back modified image data & export as PNG
        ctx.putImageData(imgData, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch (err) {
        console.warn("removeStickerBg error, falling back to original:", err);
        resolve(dataUrl);
      }
    };

    img.onerror = () => {
      resolve(dataUrl);
    };

    img.src = dataUrl;
  });
}
