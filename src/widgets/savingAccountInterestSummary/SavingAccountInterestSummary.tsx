import {Badge, Typography, Divider, Box} from "@mui/material";
import CurrencyExchangeOutlinedIcon from '@mui/icons-material/CurrencyExchangeOutlined';
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useTranslation } from "react-i18next";
import styles from "./SavingAccountInterestSummary.module.css";

const SavingAccountInterestSummary = () => {
  const { t } = useTranslation();

  return (
    <Box className={styles.summaryBlock}>
      <Box className={styles.summarySection}>
        <Badge className={styles.percentBadge}>
          <CurrencyExchangeOutlinedIcon className={styles.percentIcon} aria-hidden="true" />
        </Badge>
        <Box className={styles.textBlock}>
          <Typography className={styles.rateLabel}>
            {t("savingsInterest.summary.rateLabel")}
          </Typography>
          <Typography className={styles.rateValue}>
            {t("savingsInterest.summary.rateValue")}
          </Typography>
          <Typography className={styles.ratePeriod}>
            {t("savingsInterest.summary.ratePeriod")}
          </Typography>
        </Box>
      </Box>

      <Divider
        orientation="vertical"
        flexItem
        className={styles.summaryDivider}
        aria-hidden="true"
      />

      <Box  className={styles.summarySection}>
        <Badge className={styles.calendarBadge}>
          <CalendarTodayOutlinedIcon className={styles.calendarIcon} aria-hidden="true" />
        </Badge>
        <Box className={styles.textBlock}>
          <Typography className={styles.periodLabel}>
            {t("savingsInterest.summary.accrualLabel")}
          </Typography>
          <Typography className={styles.periodValue}>
            {t("savingsInterest.summary.accrualValue")}
          </Typography>
          <Typography className={styles.periodLabel}>
            {t("savingsInterest.summary.paymentPeriod")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SavingAccountInterestSummary;