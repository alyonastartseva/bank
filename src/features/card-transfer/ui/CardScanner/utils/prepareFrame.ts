const OUTPUT_SCALE = 3;
const CONTRAST = 1.5;

export interface FrameCropRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export const calculateFrameCropRect = (
  video: HTMLVideoElement,
  frame: HTMLElement | null
): FrameCropRect | null => {
  if (!frame || !video.videoWidth || !video.videoHeight) {
    return null;
  }

  const videoRect = video.getBoundingClientRect();
  const frameRect = frame.getBoundingClientRect();

  const scale = Math.max(
    videoRect.width / video.videoWidth,
    videoRect.height / video.videoHeight
  );

  const renderedWidth = video.videoWidth * scale;
  const renderedHeight = video.videoHeight * scale;

  const offsetX = (renderedWidth - videoRect.width) / 2;
  const offsetY = (renderedHeight - videoRect.height) / 2;

  const frameLeft = frameRect.left - videoRect.left;
  const frameTop = frameRect.top - videoRect.top;

  const rawSx = (frameLeft + offsetX) / scale;
  const rawSy = (frameTop + offsetY) / scale;

  const rawEx = (frameLeft + frameRect.width + offsetX) / scale;

  const rawEy = (frameTop + frameRect.height + offsetY) / scale;

  const sx = Math.max(0, Math.min(rawSx, video.videoWidth));
  const sy = Math.max(0, Math.min(rawSy, video.videoHeight));

  const ex = Math.max(0, Math.min(rawEx, video.videoWidth));
  const ey = Math.max(0, Math.min(rawEy, video.videoHeight));

  return {
    sx,
    sy,
    sw: ex - sx,
    sh: ey - sy,
  };
};

const applyContrast = (imageData: ImageData, contrast = CONTRAST): void => {
  const pixels = imageData.data;

  for (let i = 0; i < pixels.length; i += 4) {
    const gray = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];

    const enhanced = Math.max(0, Math.min(255, (gray - 128) * contrast + 128));

    pixels[i] = enhanced;
    pixels[i + 1] = enhanced;
    pixels[i + 2] = enhanced;
  }
};

export const prepareFrame = (
  video: HTMLVideoElement,
  frame: HTMLElement | null
): HTMLCanvasElement | null => {
  const crop = calculateFrameCropRect(video, frame);

  if (!crop) {
    return null;
  }

  const canvas = document.createElement("canvas");

  canvas.width = Math.round(crop.sw * OUTPUT_SCALE);
  canvas.height = Math.round(crop.sh * OUTPUT_SCALE);

  const context = canvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!context) return null;

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";

  context.drawImage(
    video,
    crop.sx,
    crop.sy,
    crop.sw,
    crop.sh,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);

  applyContrast(imageData);

  context.putImageData(imageData, 0, 0);

  return canvas;
};
