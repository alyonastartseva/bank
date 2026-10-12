import { useNavigate } from "react-router-dom";
import { Box, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useState } from "react";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";

import styles from "./PassportDataPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";

import { PassportDataSection } from "./components/PassportDataSection/PassportDataSection";
import { UploadSection } from "./components/UploadSection/UploadSection";

export interface PassportFormData {
  series: string;
  issueDate: string;
  issuedBy: string;
  departmentCode: string;
  expiryDate: string;
  birthPlace: string;
}

function PageHeader({ onBackClick }: { onBackClick: () => void }) {
  const { t } = useTranslation();
  return (
    <Box className={styles.pageHeader}>
      <IconButton onClick={onBackClick} className={styles.backButton}>
        <ArrowBackIcon className={styles.arrowBackIcon} />
      </IconButton>
      <ProfileHeader />
      <Box className={styles.titleBlock}>
        <h1 className={styles.pageTitle}>{t("passportDataPage.title")}</h1>
        <p className={styles.pageSubtitle}>{t("passportDataPage.subtitle")}</p>
      </Box>
    </Box>
  );
}

function PassportStepper() {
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

export default function PassportDataPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [formData, setFormData] = useState<PassportFormData>({
    series: "",
    issueDate: "",
    issuedBy: "",
    departmentCode: "",
    expiryDate: "",
    birthPlace: "",
  });

  const handleFieldChange = (field: keyof PassportFormData) => (value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    navigate("/step-3");
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <PageHeader onBackClick={() => navigate(-1)} />

        <PassportStepper />

        <Box className={styles.layoutSingleColumn}>
          <Box className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t("passportDataPage.formTitle")}</h2>
              <span className={styles.stepBadge}>{t("passportDataPage.stepBadge")}</span>
            </Box>

            <PassportDataSection formData={formData} onFieldChange={handleFieldChange} />

            <UploadSection />

            <Box className={styles.actionButtons}>
              <button className={styles.backBtnOutline} onClick={() => navigate(-1)}>
                <ArrowBackIcon fontSize="small" />
                {t("passportDataPage.button.back")}
              </button>
              <button className={styles.submitButton} onClick={handleSubmit}>
                {t("passportDataPage.button.continue")}{" "}
                <ArrowForwardIcon fontSize="small" />
              </button>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
}
