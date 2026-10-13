import { Box } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import styles from "./LoanInfo.module.css";
import { useTranslation } from "react-i18next";

export const LoanInfo = () => {
  const { t } = useTranslation();
  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <InfoIcon className={styles.infoIcon} />
        <p className={styles.label}>{t("loanApplication.info.notice")}</p>
      </Box>
    </Box>
  );
};
