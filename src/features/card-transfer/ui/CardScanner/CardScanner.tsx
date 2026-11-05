import { useEffect, useRef, useState } from "react";
import { createWorker } from "tesseract.js";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import styles from "./CardScanner.module.css";
import { useTranslation } from "react-i18next";

interface CardScannerProps {
  open: boolean;
  onClose: () => void;
  onScan: (cardNumber: string) => void;
}

export const CardScanner = ({ open, onClose, onScan }: CardScannerProps) => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraError, setCameraError] = useState("");
  const [scanError, setScanError] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const startCamera = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera unavailable");
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch {
        if (!cancelled) {
          setCameraError(t("cardScanner.cameraError"));
        }
      }
    };

    startCamera();

    return () => {
      cancelled = true;

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [open]);

  const handleScan = async () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      setScanError(t("cardScanner.cameraNotReady"));
      return;
    }

    setIsScanning(true);
    setScanError("");

    try {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Image processing failed");
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const worker = await createWorker("eng");

      try {
        const {
          data: { text },
        } = await worker.recognize(canvas);

        const candidates = text
          .split(/\r?\n/)
          .map((line) => line.replace(/\D/g, ""))
          .filter((line) => line.length === 16);

        const cardNumber = candidates[0];

        if (!cardNumber) {
          setScanError(t("cardScanner.scanNotRecognized"));
          return;
        }

        onScan(cardNumber);
        onClose();
      } finally {
        await worker.terminate();
      }
    } catch {
      setScanError(t("cardScanner.scanError"));
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{t("cardScanner.title")}</DialogTitle>

      <DialogContent>
        <p className={styles.description}>
          {t("cardScanner.description")}
        </p>

        {cameraError ? (
          <Alert severity="error">{cameraError}</Alert>
        ) : (
          <div className={styles.cameraWrapper}>
            <video ref={videoRef} className={styles.video} autoPlay muted playsInline />
            <div className={styles.scanFrame} />
          </div>
        )}

        {scanError && (
          <Alert severity="warning" className={styles.error}>
            {scanError}
          </Alert>
        )}

        {isScanning && (
          <div className={styles.loading}>
            <CircularProgress size={24} />
            <span>{t("cardScanner.loading")}</span>
          </div>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={isScanning}>
          {t("cardScanner.cancel")}
        </Button>

        <Button
          variant="contained"
          onClick={handleScan}
          disabled={Boolean(cameraError) || isScanning}
        >
          {isScanning
              ? t("cardScanner.scanning")
              : t("cardScanner.scan")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
