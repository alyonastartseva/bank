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
        <Badge
          sx={{
            width: "66px",
            height: "66px",
            backgroundColor: "var(--color-primary)",
            color: "#ffffff",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <PercentOutlinedIcon
            sx={{ width: "38px", height: "38px" }}
            aria-hidden="true"
          />
        </Badge>
        <Stack spacing={0.25} alignItems="flex-start">
          <Typography
            sx={{
              fontSize: "var(--font-md)",
              fontWeight: "500",
              color: "var(--color-text-primary)",
            }}
          >
            {t("savingsConditions.summary.rateLabel")}
          </Typography>
          <Typography
            sx={{
              fontSize: "var(--font-lg)",
              fontWeight: "800",
              lineHeight: 1.1,
              color: "var(--color-text-primary)",
            }}
          >
            {t("savingsConditions.summary.rateValue")}
          </Typography>
          <Typography
            sx={{
              fontSize: "var(--font-md)",
              color: "var(--color-text-primary)",
            }}
          >
            {t("savingsConditions.summary.ratePeriod")}
          </Typography>
        </Stack>
      </Stack>

      <Divider
        orientation="vertical"
        flexItem
        className={styles.summaryDivider}
        sx={{
          borderColor: "var(--color-border-primary)",
          borderWidth: "1px",
          mx: "64px",
        }}
        aria-hidden="true"
      />

      <Stack direction="row" alignItems="center" className={styles.summarySection}>
        <Badge
          sx={{
            width: "54px",
            height: "54px",
            backgroundColor: "var(--color-paper-bg)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <CalendarTodayOutlinedIcon
            sx={{
              width: "25px",
              height: "25px",
              color: "var(--color-text-primary)",
            }}
            aria-hidden="true"
          />
        </Badge>
        <Stack spacing={0.25} alignItems="flex-start">
          <Typography
            sx={{
              fontSize: "var(--font-md)",
              fontWeight: "400",
              color: "var(--color-text-primary)",
            }}
          >
            {t("savingsConditions.summary.periodLabel")}
          </Typography>
          <Typography
            sx={{
              fontSize: "var(--font-md)",
              fontWeight: "800",
              lineHeight: 1.1,
              color: "var(--color-text-primary)",
            }}
          >
            {t("savingsConditions.summary.periodValue")}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default SavingAccountTermsSummary;
