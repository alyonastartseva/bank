import { Box, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import styles from "../../PassportDataPage.module.css";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import React from "react";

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
      <ProfileHeader />
      <Box className={styles.titleBlock}>
        <h1 className={styles.pageTitle}>{t("passportDataPage.title")}</h1>
        <p className={styles.pageSubtitle}>{t("passportDataPage.subtitle")}</p>
      </Box>
    </Box>
  );
}
