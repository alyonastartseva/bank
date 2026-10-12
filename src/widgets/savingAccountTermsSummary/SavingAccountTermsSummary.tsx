import React from "react";
import { Stack, Badge, Typography, Divider } from "@mui/material";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useTranslation } from "react-i18next";
import styles from "./SavingAccountTermsSummary.module.css";

const SavingAccountTermsSummary = () => {
  const { t } = useTranslation();

  return (
    <Stack direction={{ xs: "column", sm: "row" }} className={styles.summaryBlock}>
      <Stack direction="row" alignItems="center" className={styles.summarySection}>
        <Badge className={styles.percentBadge}>
          <PercentOutlinedIcon
            className={styles.percentIcon}
            aria-hidden="true"
          />
        </Badge>
        <Stack spacing={0.25} alignItems="flex-start" className={styles.textBlock}>
          <Typography className={styles.rateLabel}>
            {t("savingsConditions.summary.rateLabel")}
          </Typography>
          <Typography className={styles.rateValue}>
            {t("savingsConditions.summary.rateValue")}
          </Typography>
          <Typography className={styles.ratePeriod}>
            {t("savingsConditions.summary.ratePeriod")}
          </Typography>
        </Stack>
      </Stack>

      <Divider
        orientation="vertical"
        flexItem
        className={styles.summaryDivider}
        aria-hidden="true"
      />

      <Stack direction="row" alignItems="center" className={styles.summarySection}>
        <Badge className={styles.calendarBadge}>
          <CalendarTodayOutlinedIcon
            className={styles.calendarIcon}
            aria-hidden="true"
          />
        </Badge>
        <Stack spacing={0.25} alignItems="flex-start" className={styles.textBlock}>
          <Typography className={styles.periodLabel}>
            {t("savingsConditions.summary.periodLabel")}
          </Typography>
          <Typography className={styles.periodValue}>
            {t("savingsConditions.summary.periodValue")}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default SavingAccountTermsSummary;
