import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import styles from "../../OpenCurrentAccountPage.module.css";

export function AccountStepper() {
  const { t } = useTranslation();
  return (
    <Box className={styles.stepperContainer}>
      <div className={styles.step}>
        <div className={`${styles.stepCircle} ${styles.activeStep}`}>1</div>
        <span className={`${styles.stepLabel} ${styles.activeLabel}`}>
          {t("openCurrentAccountPage.steps.personalData")}
        </span>
      </div>
      <div className={styles.stepLine}></div>
      <div className={styles.step}>
        <div className={styles.stepCircle}>2</div>
        <span className={styles.stepLabel}>
          {t("openCurrentAccountPage.steps.passportData")}
        </span>
      </div>
      <div className={styles.stepLine}></div>
      <div className={styles.step}>
        <div className={styles.stepCircle}>3</div>
        <span className={styles.stepLabel}>
          {t("openCurrentAccountPage.steps.confirmation")}
        </span>
      </div>
    </Box>
  );
}
