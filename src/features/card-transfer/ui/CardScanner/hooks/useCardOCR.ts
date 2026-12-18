import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createWorker, type Worker } from "tesseract.js";
import { useTranslation } from "react-i18next";
import type { RefObject } from "react";
import {
  createEmptyDigits,
  extractDigits,
  getDigitsPreview,
} from "../utils/extractCardNumber";
import {
  createScanStability,
  isCompleteCardNumber,
  isScanConfirmed,
  updateScanStability,
} from "../utils/validateScanResult";
import { prepareFrame } from "../utils/prepareFrame";

const FRAME_INTERVAL = 200;

interface UseCardOCRParams {
  open: boolean;
  cameraReady: boolean;
  isMobile: boolean;
  videoRef: RefObject<HTMLVideoElement | null>;
  scanFrameRef: RefObject<HTMLDivElement | null>;
  onScan: (cardNumber: string) => void;
  onClose: () => void;
}

export const useCardOCR = ({
  open,
  cameraReady,
  isMobile,
  videoRef,
  scanFrameRef,
  onScan,
  onClose,
}: UseCardOCRParams) => {
  const { t } = useTranslation();

  const workerRef = useRef<Worker | null>(null);

  const cancelledRef = useRef(false);
  const completedRef = useRef(false);

  const stabilityRef = useRef(createScanStability());

  const onScanRef = useRef(onScan);
  const onCloseRef = useRef(onClose);

  const [scanError, setScanError] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const [recognizedDigits, setRecognizedDigits] = useState<string[]>(createEmptyDigits);
  const recognizedCount = recognizedDigits.filter(Boolean).length;

  useLayoutEffect(() => {
    onScanRef.current = onScan;
    onCloseRef.current = onClose;
  }, [onScan, onClose]);

  useEffect(() => {
    if (!open || !cameraReady) return;

    cancelledRef.current = false;
    completedRef.current = false;

    stabilityRef.current = createScanStability();

    let timer: ReturnType<typeof setTimeout> | undefined;

    const startOCR = async () => {
      setRecognizedDigits(createEmptyDigits());
      setScanError("");
      setIsScanning(true);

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

            const canvas = prepareFrame(video, scanFrameRef.current);

            if (!canvas) return;

            const result = await worker.recognize(canvas);

            const text = result.data.text ?? "";
            const digits = extractDigits(text);

            if (cancelledRef.current) return;

            const previewDigits = getDigitsPreview(digits);

            if (previewDigits.length > 0) {
              setRecognizedDigits(previewDigits);
            }

            if (!isCompleteCardNumber(digits)) {
              return;
            }

            setRecognizedDigits(digits.split(""));

            const stability = updateScanStability(stabilityRef.current, digits);

            stabilityRef.current = stability;

            if (isScanConfirmed(stability, isMobile)) {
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
  }, [open, cameraReady, t, isMobile, videoRef, scanFrameRef]);

  return { scanError, isScanning, recognizedDigits, recognizedCount };
};
