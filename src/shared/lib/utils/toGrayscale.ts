import {
  RED_LUMA_COEFFICIENT,
  GREEN_LUMA_COEFFICIENT,
  BLUE_LUMA_COEFFICIENT,
  RGBA_CHANNEL_COUNT,
} from "@/shared/config/constants";

// Чёрно-белое изображение
export const toGrayscale = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) => {
  const imageData = ctx.getImageData(0, 0, width, height);
  const pixels = imageData.data;

  for (let i = 0; i < pixels.length; i += RGBA_CHANNEL_COUNT) {
    const brightness =
      RED_LUMA_COEFFICIENT * pixels[i] +
      GREEN_LUMA_COEFFICIENT * pixels[i + 1] +
      BLUE_LUMA_COEFFICIENT * pixels[i + 2];

    pixels[i] = brightness;
    pixels[i + 1] = brightness;
    pixels[i + 2] = brightness;
  }

  ctx.putImageData(imageData, 0, 0);
};