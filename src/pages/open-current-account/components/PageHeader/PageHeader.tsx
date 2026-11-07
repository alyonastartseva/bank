import { Box, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import styles from "../../OpenCurrentAccountPage.module.css";

interface PageHeaderProps {
  onBackClick: () => void;
}

export function PageHeader({ onBackClick }: PageHeaderProps) {
  const { t } = useTranslation();
  return (
    <Box className={styles.pageHeader}>
      <IconButton onClick={onBackClick} className={styles.backButton}>
        <ArrowBackIcon className={styles.arrowBackIcon} />
      </IconButton>
      <Box className={styles.titleBlock}>
        <h1 className={styles.pageTitle}>{t("openCurrentAccountPage.title")}</h1>
        <p className={styles.pageSubtitle}>{t("openCurrentAccountPage.subtitle")}</p>
      </Box>
    </Box>
  );
}
