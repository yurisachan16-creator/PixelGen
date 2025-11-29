import { PixelSettings } from '../types';

/**
 * Adjusts color contrast
 * Factor range: -100 to 100
 */
const adjustContrast = (val: number, factor: number): number => {
  const f = (259 * (factor + 255)) / (255 * (259 - factor));
  return Math.min(255, Math.max(0, f * (val - 128) + 128));
};

/**
 * Main processing function.
 * 1. Downscales image to pixel dimensions
 * 2. Manipulates pixel data (quantization, saturation, contrast)
 * 3. Upscales back to original size with nearest-neighbor
 */
export const processImage = (
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  settings: PixelSettings,
  width: number,
  height: number
) => {
  // 1. Calculate sample size
  // Ensure pixelSize is at least 1
  const pixelSize = Math.max(1, Math.floor(settings.pixelSize));
  const sampleW = Math.ceil(width / pixelSize);
  const sampleH = Math.ceil(height / pixelSize);

  // 2. Create an offscreen canvas for downsampling
  const offCanvas = document.createElement('canvas');
  offCanvas.width = sampleW;
  offCanvas.height = sampleH;
  const offCtx = offCanvas.getContext('2d');
  
  if (!offCtx) return;

  // Draw original image drastically scaled down
  offCtx.drawImage(img, 0, 0, sampleW, sampleH);

  // 3. Get Pixel Data for manipulation (Color reduction, Effects)
  const imageData = offCtx.getImageData(0, 0, sampleW, sampleH);
  const data = imageData.data;

  const paletteFactor = Math.floor(255 / Math.max(2, settings.colorPaletteSize));
  const contrast = settings.contrast; // range -100 to 100
  // Simple saturation approx by blending with grayscale value
  const satMult = 1 + (settings.saturation / 100);

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    // -- Contrast --
    if (contrast !== 0) {
      r = adjustContrast(r, contrast);
      g = adjustContrast(g, contrast);
      b = adjustContrast(b, contrast);
    }

    // -- Saturation / Grayscale --
    const gray = 0.2989 * r + 0.5870 * g + 0.1140 * b;
    
    if (settings.isGrayscale) {
      r = g = b = gray;
    } else if (settings.saturation !== 0) {
      r = gray + (r - gray) * satMult;
      g = gray + (g - gray) * satMult;
      b = gray + (b - gray) * satMult;
    }

    // -- Color Quantization (Palette Reduction) --
    // Simple rounding to nearest palette step
    r = Math.floor(r / paletteFactor) * paletteFactor;
    g = Math.floor(g / paletteFactor) * paletteFactor;
    b = Math.floor(b / paletteFactor) * paletteFactor;

    // Clamp
    data[i] = Math.min(255, Math.max(0, r));
    data[i + 1] = Math.min(255, Math.max(0, g));
    data[i + 2] = Math.min(255, Math.max(0, b));
  }

  // Put modified pixels back to offscreen canvas
  offCtx.putImageData(imageData, 0, 0);

  // 4. Draw back to main canvas with nearest-neighbor interpolation
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(offCanvas, 0, 0, sampleW, sampleH, 0, 0, width, height);
};
