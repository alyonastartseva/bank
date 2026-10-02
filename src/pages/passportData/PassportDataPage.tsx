import { useNavigate } from "react-router-dom";
import { Box, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import NumbersOutlinedIcon from "@mui/icons-material/NumbersOutlined";
import OutputOutlinedIcon from "@mui/icons-material/OutputOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

import styles from "./PassportDataPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

export default function PassportDataPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <Box className={styles.pageHeader}>
          <IconButton onClick={() => navigate(-1)} className={styles.backButton}>
            <ArrowBackIcon className={styles.arrowBackIcon} />
          </IconButton>
          <Box className={styles.titleBlock}>
            <h1 className={styles.pageTitle}>{t("passportDataPage.title")}</h1>
            <p className={styles.pageSubtitle}>{t("passportDataPage.subtitle")}</p>
          </Box>
        </Box>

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

        <Box className={styles.layoutSingleColumn}>
          <Box className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t("passportDataPage.formTitle")}</h2>
              <span className={styles.stepBadge}>{t("passportDataPage.stepBadge")}</span>
            </Box>

            <Box className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>
                {t("passportDataPage.russianPassport")}
              </h3>
            </Box>

            <Box className={styles.inputGrid3}>
              <InputField
                label={t("passportDataPage.fields.series")}
                placeholder={t("passportDataPage.placeholders.series")}
                icon={<BadgeOutlinedIcon />}
              />
              <InputField
                label={t("passportDataPage.fields.issueDate")}
                placeholder={t("passportDataPage.placeholders.issueDate")}
                icon={<CalendarTodayIcon />}
              />
              <InputField
                label={t("passportDataPage.fields.issuedBy")}
                placeholder={t("passportDataPage.placeholders.issuedBy")}
                icon={<ArticleOutlinedIcon />}
              />
            </Box>

            <Box className={styles.inputGrid2}>
              <InputField
                label={t("passportDataPage.fields.departmentCode")}
                placeholder={t("passportDataPage.placeholders.departmentCode")}
                icon={<NumbersOutlinedIcon />}
              />
              <InputField
                label={t("passportDataPage.fields.expiryDate")}
                placeholder={t("passportDataPage.placeholders.expiryDate")}
                icon={<CalendarTodayIcon />}
              />
            </Box>

            <Box className={styles.inputGrid1}>
              <InputField
                label={t("passportDataPage.fields.birthPlace")}
                placeholder={t("passportDataPage.placeholders.birthPlace")}
                icon={<OutputOutlinedIcon />}
              />
            </Box>

            <Box className={styles.sectionHeader} style={{ marginTop: "24px" }}>
              <h3 className={styles.sectionTitle}>
                {t("passportDataPage.upload.title")}
              </h3>
            </Box>

            <Box className={styles.uploadSectionGrid}>
              <Box className={styles.uploadZone}>
                <Box className={styles.uploadIconWrapper}>
                  <CloudUploadOutlinedIcon className={styles.uploadIcon} />
                </Box>
                <Box className={styles.uploadTextWrapper}>
                  <p className={styles.uploadTitle}>
                    {t("passportDataPage.upload.title")}
                  </p>
                  <p className={styles.uploadSubtitle}>
                    {t("passportDataPage.upload.subtitle")}
                  </p>
                </Box>
              </Box>

              <Box className={styles.securityBox}>
                <Box className={styles.securityIconWrapper}>
                  <ShieldOutlinedIcon className={styles.securityIcon} />
                </Box>
                <Box className={styles.securityTextWrapper}>
                  <p className={styles.securityTitle}>
                    {t("passportDataPage.security.title")}
                  </p>
                  <p className={styles.securitySubtitle}>
                    {t("passportDataPage.security.subtitle")}
                  </p>
                </Box>
              </Box>
            </Box>

            <Box className={styles.actionButtons}>
              <button className={styles.backBtnOutline} onClick={() => navigate(-1)}>
                <ArrowBackIcon fontSize="small" />
                {t("passportDataPage.button.back")}
              </button>
              <button className={styles.submitButton} onClick={() => navigate("/step-3")}>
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

function InputField({
  label,
  placeholder,
  icon,
}: {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
}) {
  return (
    <Box className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>
      <Box className={styles.inputWrapper}>
        <Box className={styles.inputIcon}>{icon}</Box>
        <input type="text" className={styles.inputElement} placeholder={placeholder} />
      </Box>
    </Box>
  );
}
