import styles from "./CardScanner.module.css";
import { useRef } from "react";
import { Alert, LinearProgress, useMediaQuery, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { renderHeaderContent } from "./renderHeaderContent";
import { useCamera } from "./hooks/useCamera";
import { useCardOCR } from "./hooks/useCardOCR";
import { DIGITS_COUNT } from "./utils/extractCardNumber";

interface CardScannerProps {
  open: boolean;
  onClose: () => void;
  onScan: (cardNumber: string) => void;
}

export const CardScanner = ({ open, onClose, onScan }: CardScannerProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const scanFrameRef = useRef<HTMLDivElement>(null);

  const { videoRef, cameraError, cameraReady } = useCamera({
    open,
    isMobile,
  });

  const { scanError, isScanning, recognizedCount } = useCardOCR({
    open,
    cameraReady,
    isMobile,
    videoRef,
    scanFrameRef,
    onScan,
    onClose,
  });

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
              value={(recognizedCount / DIGITS_COUNT) * 100}
            />
          </div>
        </div>
      )}
    </div>
  );
};
