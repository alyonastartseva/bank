import React from "react";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

import styles from "../../OpenCurrentAccountPage.module.css";

const STEPS = [
  "openCurrentAccountPage.steps.personalData",
  "openCurrentAccountPage.steps.passportData",
  "openCurrentAccountPage.steps.confirmation",
];

interface AccountStepperProps {
  currentStep: number;
}

export function AccountStepper({ currentStep }: AccountStepperProps) {
  const { t } = useTranslation();

  return (
    <Box className={styles.stepperContainer}>
      {STEPS.map((stepKey, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;

        return (
          <React.Fragment key={stepKey}>
            <div className={styles.step}>
              <div
                className={`${styles.stepCircle} ${isActive ? styles.activeStep : ""} ${isDone ? styles.doneStep : ""}`}
              >
                {index + 1}
              </div>
              <span
                className={`${styles.stepLabel} ${isActive ? styles.activeLabel : ""}`}
              >
                {t(stepKey)}
              </span>
            </div>

            {index < STEPS.length - 1 && <div className={styles.stepLine}></div>}
          </React.Fragment>
        );
      })}
    </Box>
  );
}
