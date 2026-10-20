import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useState } from "react";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import styles from "./PassportDataPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import { PageHeader } from "./components/PageHeader/PageHeader";
import { PassportStepper } from "./components/PassportStepper/PassportStepper";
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
