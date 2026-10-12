import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

import styles from "../../PassportDataPage.module.css";

export function UploadSection() {
  const { t } = useTranslation();

  return (
    <>
      <Box className={styles.sectionHeader}>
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
    </>
  );
}
