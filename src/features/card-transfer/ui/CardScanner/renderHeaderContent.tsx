import { Alert, CircularProgress } from "@mui/material";
import styles from "./renderHeaderContent.module.css";

interface CardScannerHeaderContentProps {
  scanError: string | null;
  isScanning: boolean;
  t: (key: string) => string;
}

export const renderHeaderContent = ({
  scanError,
  isScanning,
  t,
}: CardScannerHeaderContentProps) => {
  if (scanError) {
    return (
      <Alert severity="warning" className={styles.error}>
        {scanError}
      </Alert>
    );
  }

  if (isScanning) {
    return (
      <div className={styles.loading}>
        <CircularProgress size={24} />
        <span>{t("cardScanner.loading")}</span>
      </div>
    );
  }

  return (
    <div className={styles.headerWrapper}>
      <p className={styles.title}>{t("cardScanner.title")}</p>
    </div>
  );
};
