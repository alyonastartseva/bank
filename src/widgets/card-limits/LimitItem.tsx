import { Stack, Typography, LinearProgress } from "@mui/material";
import styles from "./LimitItem.module.css";
import { useTranslation } from "react-i18next";

interface LimitItemProps {
  title: string;
  remaining: number;
  limit: number;
  currency?: string;
}

const formatter = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const LimitItem = ({ title, remaining, limit, currency }: LimitItemProps) => {
  const { t } = useTranslation();
  const safeRemaining = typeof remaining === "number" && remaining >= 0 ? remaining : 0;
  const safeLimit = typeof limit === "number" && limit >= 0 ? limit : 0;

  const progress = safeLimit > 0 ? Math.min((safeRemaining / safeLimit) * 100, 100) : 0;

  const formattedLimit = formatter.format(safeLimit);
  const formattedRemaining = formatter.format(safeRemaining);
  return (
    <Stack className={styles.item}>
      <h2 className={styles.itemTitle}>{title}</h2>
      <Typography className={styles.remaining}>
        {t("cardLimits.remaining")} {formattedRemaining} {currency}
      </Typography>

      <LinearProgress
        className={styles.progressLine}
        variant="determinate"
        value={progress}
      />
      <Typography className={styles.limit}>
        {t("cardLimits.limit")} {formattedLimit} {currency}
      </Typography>
    </Stack>
  );
};
