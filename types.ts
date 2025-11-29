export interface PixelSettings {
  pixelSize: number;
  colorPaletteSize: number; // 2 to 256
  contrast: number; // -100 to 100
  saturation: number; // -100 to 100
  isGrayscale: boolean;
  dithering: boolean;
}

export const DEFAULT_SETTINGS: PixelSettings = {
  pixelSize: 8,
  colorPaletteSize: 32,
  contrast: 0,
  saturation: 0,
  isGrayscale: false,
  dithering: false,
};
