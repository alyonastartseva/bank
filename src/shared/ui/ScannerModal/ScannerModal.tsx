import { useTranslation } from "react-i18next";
import type { RefObject } from "react";
import styles from "./ScannerModal.module.css";

interface IScannerModalProps {
  isOpen: boolean;
  isRecognizing: boolean;
  scanError: string | null;
  videoRef: RefObject<HTMLVideoElement | null>;
  onRecognize: () => void;
  onClose: () => void;
}

export const ScannerModal = ({
  isOpen,
  isRecognizing,
  scanError,
  videoRef,
  onRecognize,
  onClose,
}: IScannerModalProps) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className={styles.scannerOverlay}>
      <div className={styles.scannerContainer}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={styles.scannerVideo}
        />

        <button
          onClick={onRecognize}
          className={`${styles.scannerCloseButton} ${styles.scannerRecognizeButton}`}
          disabled={isRecognizing}
        >
          {isRecognizing ? t("scanner.recognizing") : t("scanner.scan")}
        </button>

        <button
          onClick={onClose}
          className={`${styles.scannerCloseButton} ${styles.scannerCloseSecondary}`}
        >
          {t("scanner.close")}
        </button>

        {scanError && (
          <div className={styles.scannerError}>
            {scanError}
          </div>
        )}
      </div>
    </div>
  );
};