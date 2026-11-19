import styles from "./CardScanner.module.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createWorker, type Worker } from "tesseract.js";
import { Alert, LinearProgress, useMediaQuery, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { renderHeaderContent } from "./renderHeaderContent";

interface CardScannerProps {
  open: boolean;
  onClose: () => void;
  onScan: (cardNumber: string) => void;
}

const FRAME_INTERVAL = 200;
const DIGITS_COUNT = 16;
const REQUIRED_STABLE_FRAMES = 2;
export const CardScanner = ({ open, onClose, onScan }: CardScannerProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const videoRef = useRef<HTMLVideoElement>(null);
  const scanFrameRef = useRef<HTMLDivElement>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const workerRef = useRef<Worker | null>(null);

  const cancelledRef = useRef(false);
  const completedRef = useRef(false);

  const previousCandidateRef = useRef("");
  const stableFramesRef = useRef(0);

  const onScanRef = useRef(onScan);
  const onCloseRef = useRef(onClose);

  const [cameraError, setCameraError] = useState("");
  const [scanError, setScanError] = useState("");

  const [cameraReady, setCameraReady] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const [recognizedDigits, setRecognizedDigits] = useState<string[]>(
    Array(DIGITS_COUNT).fill("")
  );
  const recognizedCount = recognizedDigits.filter(Boolean).length;

  useLayoutEffect(() => {
    onScanRef.current = onScan;
    onCloseRef.current = onClose;
  }, [onScan, onClose]);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const startCamera = async () => {
      let stream: MediaStream | null = null;

      try {
        setCameraError("");
        setCameraReady(false);

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera unavailable");
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 30, max: 30 },
          },
          audio: false,
        });

        const track = stream.getVideoTracks()[0];

        if (isMobile) {
          try {
            await track.applyConstraints({
              advanced: [
                {
                  zoom: 2,
                } as MediaTrackConstraintSet,
              ],
            });
          } catch (err) {
            console.error("Zoom error:", err);
          }
        }

        if (cancelled) {
          stream.getTracks().forEach((trackItem) => trackItem.stop());
          return;
        }

        streamRef.current = stream;

        const video = videoRef.current;

        if (!video) {
          throw new Error("Video element unavailable");
        }

        video.srcObject = stream;

        await video.play();

        if (cancelled) {
          stream.getTracks().forEach((trackItem) => trackItem.stop());
          streamRef.current = null;
          return;
        }
        setCameraReady(true);
      } catch {
        stream?.getTracks().forEach((trackItem) => trackItem.stop());
        if (streamRef.current === stream) {
          streamRef.current = null;
        }
        if (!cancelled) {
          setCameraError(t("cardScanner.cameraError"));
        }
      }
    };

    startCamera();

    const currentVideoRef = videoRef.current;

    return () => {
      cancelled = true;

      streamRef.current?.getTracks().forEach((trackItem) => trackItem.stop());
      streamRef.current = null;

      if (currentVideoRef) {
        currentVideoRef.srcObject = null;
      }

      setCameraReady(false);
    };
  }, [open, t, isMobile]);

  const prepareFrame = (video: HTMLVideoElement): HTMLCanvasElement | null => {
    const frame = scanFrameRef.current;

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

    const sw = ex - sx;
    const sh = ey - sy;

    const outputScale = 3;

    const canvas = document.createElement("canvas");

    canvas.width = Math.round(sw * outputScale);
    canvas.height = Math.round(sh * outputScale);

    const context = canvas.getContext("2d", {
      willReadFrequently: true,
    });

    if (!context) return null;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    context.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);

    const pixels = imageData.data;
    const contrast = 1.5;

    for (let i = 0; i < pixels.length; i += 4) {
      const gray = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];

      const enhanced = Math.max(0, Math.min(255, (gray - 128) * contrast + 128));

      pixels[i] = enhanced;
      pixels[i + 1] = enhanced;
      pixels[i + 2] = enhanced;
    }

    context.putImageData(imageData, 0, 0);

    return canvas;
  };

  useEffect(() => {
    if (!open || !cameraReady) return;

    cancelledRef.current = false;
    completedRef.current = false;

    previousCandidateRef.current = "";
    stableFramesRef.current = 0;

    const resetState = () => {
      setRecognizedDigits(Array(DIGITS_COUNT).fill(""));
      setScanError("");
      setIsScanning(true);
    };

    resetState();

    let timer: ReturnType<typeof setTimeout> | undefined;

    const startOCR = async () => {
      let worker: Worker | null = null;

      try {
        worker = await createWorker("eng");

        if (cancelledRef.current) {
          await worker.terminate();
          return;
        }

        workerRef.current = worker;

        await worker.setParameters({
          tessedit_char_whitelist: "0123456789",
          tessedit_pageseg_mode: "7" as Parameters<
            Worker["setParameters"]
          >[0]["tessedit_pageseg_mode"],
        });

        const processFrame = async () => {
          if (cancelledRef.current || completedRef.current || !worker) {
            return;
          }

          try {
            const video = videoRef.current;

            if (!video || video.readyState < 2 || !video.videoWidth) {
              return;
            }

            const canvas = prepareFrame(video);

            if (!canvas) return;

            const result = await worker.recognize(canvas);

            const text = result.data.text ?? "";
            const digits = text.replace(/\D/g, "");

            if (cancelledRef.current) return;

            const cleanDigits = digits.slice(0, DIGITS_COUNT);

            if (cleanDigits.length > 0) {
              setRecognizedDigits(cleanDigits.split(""));
            }

            if (digits.length !== DIGITS_COUNT) {
              return;
            }

            setRecognizedDigits(digits.split(""));

            if (previousCandidateRef.current === digits) {
              stableFramesRef.current += 1;
            } else {
              previousCandidateRef.current = digits;
              stableFramesRef.current = 1;
            }

            if (isMobile) {
              completedRef.current = true;
              onScanRef.current(digits);
              onCloseRef.current();
            } else if (stableFramesRef.current >= REQUIRED_STABLE_FRAMES) {
              completedRef.current = true;
              onScanRef.current(digits);
              onCloseRef.current();
            }
          } catch (error) {
            if (!cancelledRef.current) {
              console.error("OCR frame error:", error);
            }
          } finally {
            if (!cancelledRef.current && !completedRef.current) {
              timer = setTimeout(processFrame, FRAME_INTERVAL);
            }
          }
        };

        processFrame();
      } catch {
        if (!cancelledRef.current) {
          setScanError(t("cardScanner.scanError"));
          setIsScanning(false);
        }
      }
    };

    startOCR();

    return () => {
      cancelledRef.current = true;

      if (timer) clearTimeout(timer);

      const currentWorker = workerRef.current;

      workerRef.current = null;

      if (currentWorker) {
        currentWorker.terminate();
      }

      setIsScanning(false);
    };
  }, [open, cameraReady, t, isMobile]);

  if (!open) return null;

  return (
    <div className={styles.overlay}>
      {cameraError ? (
        <>
          <Alert severity="error">{cameraError}</Alert>
          <button className={styles.closeButton} onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </>
      ) : (
        <div className={styles.modal}>
          <div className={styles.header}>
            {renderHeaderContent({
              scanError,
              isScanning,
              t,
            })}
            <button className={styles.closeButton} onClick={onClose} aria-label="Закрыть">
              ✕
            </button>
          </div>
          <div className={styles.viewport}>
            <video ref={videoRef} className={styles.video} autoPlay playsInline muted />
            <div className={styles.cardFrame}>
              <div className={styles.scanFrame} ref={scanFrameRef} />
            </div>
            <LinearProgress
              className={styles.headerProgress}
              variant="determinate"
              value={(recognizedCount / 16) * 100}
            />
          </div>
        </div>
      )}
    </div>
  );
};
