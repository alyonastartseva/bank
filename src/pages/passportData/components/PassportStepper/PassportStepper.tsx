import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import CheckIcon from "@mui/icons-material/Check";
import styles from "../../PassportDataPage.module.css";
import React from "react";

export function PassportStepper() {
  const { t } = useTranslation();
  return (
    <Box className={styles.stepperContainer}>
      <div className={styles.step}>
        <div className={`${styles.stepCircle} ${styles.completedStep}`}>
          <CheckIcon className={styles.checkIcon} />
        </div>
        <span className={`${styles.stepLabel} ${styles.completedLabel}`}>
          {t("passportDataPage.steps.personalData")}
        </span>
      </div>

      <div className={`${styles.stepLine} ${styles.completedLine}`}></div>
      <div className={styles.step}>
        <div className={`${styles.stepCircle} ${styles.activeStep}`}>2</div>
        <span className={`${styles.stepLabel} ${styles.activeLabel}`}>
          {t("passportDataPage.steps.passportData")}
        </span>
      </div>
      <div className={styles.stepLine}></div>
      <div className={styles.step}>
        <div className={styles.stepCircle}>3</div>
        <span className={styles.stepLabel}>
          {t("passportDataPage.steps.confirmation")}
        </span>
      </div>
    </Box>
  );
}
