import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Tesseract from "tesseract.js";
import { validateCard } from "@/shared/ui/Input/validators";

// Формула яркости
const RED_LUMA_COEFFICIENT = 0.299;
const GREEN_LUMA_COEFFICIENT = 0.587;
const BLUE_LUMA_COEFFICIENT = 0.114;
const RGBA_CHANNEL_COUNT = 4;
// черно-белое изображение
const toGrayscale = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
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

const CARD_NUMBER_LENGTH = 16;

interface IUseCardScannerProps {
  onScan: (cardNumber: string) => void;
}

export const useCardScanner = ({ onScan }: IUseCardScannerProps) => {
  const { t } = useTranslation();
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isScannerOpenRef = useRef(false);

  const closeScanner = () => {
    setIsScannerOpen(false);
    setScanError(null);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const openScanner = () => {
    setScanError(null);
    setIsScannerOpen(true);
  };

  useEffect(() => {
    isScannerOpenRef.current = isScannerOpen;
  }, [isScannerOpen]);

  useEffect(() => {
    if (!isScannerOpen) return;

    setScanError(null);
    let isActive = true;

    const startCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setScanError(t("scanner.browserNotSupported"));
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });

        if (!isActive) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn("Ошибка доступа к камере:", err);
        setScanError(t("scanner.cameraAccessError"));
      }
    };

    startCamera();

    return () => {
      isActive = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [isScannerOpen, t]);

  const handleRecognize = async () => {
    if (!videoRef.current) return;
    setIsRecognizing(true);

    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");

      if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          toGrayscale(ctx, canvas.width, canvas.height);

          const { data: ocrData } = await Tesseract.recognize(canvas, "eng", {
            tessedit_char_whitelist: "0123456789",
         });


        if (!isScannerOpenRef.current) return;

        const digits = ocrData.text.replace(/\D/g, "");
        if (digits.length >= CARD_NUMBER_LENGTH) {
          const number = digits.slice(0, CARD_NUMBER_LENGTH);

          if (validateCard(number).isValid) {
            onScan(number);
            closeScanner();
          } else {
            setScanError(t("scanner.invalidCard"));
          }
        } else {
          setScanError(t("scanner.recognizeError"));
        }
      }
    } catch (err) {
      console.warn("Ошибка распознавания:", err);
      setScanError(t("scanner.recognizeError"));
    } finally {
      setIsRecognizing(false);
    }
  };

  return {
    isScannerOpen,
    isRecognizing,
    scanError,
    videoRef,
    openScanner,
    closeScanner,
    handleRecognize,
  };
};
