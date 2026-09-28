import { Box } from "@mui/material";
import { LimitItem } from "./LimitItem";
import styles from "./CardLimits.module.css";
import { useTranslation } from "react-i18next";

interface CardLimitsProps {
  currency?: string;
}

export const CardLimits = ({ currency }: CardLimitsProps) => {
  const { t } = useTranslation();

  const dataLimitItems = [
    {
      id: 1,
      title: t("cardLimits.dailySpending"),
      remaining: 3541.35,
      limit: 6000.0,
    },
    {
      id: 2,
      title: t("cardLimits.dailyCashWithdrawal"),
      remaining: 1000.0,
      limit: 1000.0,
    },
    {
      id: 3,
      title: t("cardLimits.monthlySpending"),
      remaining: 8541.35,
      limit: 11000.0,
    },
  ];

  return (
    <Box className={styles.wrapper}>
      <h2 className={styles.title}>{t("cardLimits.title")}</h2>
      <Box className={styles.card}>
        <Box className={styles.items}>
          {dataLimitItems.map((item) => (
            <LimitItem
              key={item.id}
              title={item.title}
              remaining={item.remaining}
              limit={item.limit}
              currency={currency}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};
