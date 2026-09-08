import { Stack, Typography, LinearProgress } from "@mui/material";
import styles from "./LimitItem.module.css";

type LimitItemProps = {
  title: string;
  remaining: number;
  limit: number;
};

const formatter = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const LimitItem = ({ title, remaining, limit }: LimitItemProps) => {
  const progress = (remaining / limit) * 100;
  return (
    <Stack className={styles.item}>
      <Typography
        className={styles.itemTitle}
        sx={{
          fontSize: "var(--font-sm)",
          fontWeight: 600,
        }}
      >
        {title}
      </Typography>
      <Typography className={styles.remaining}>{`Осталось ${formatter.format(remaining)} USD`}</Typography>

      <LinearProgress
        className={styles.progressLine}
        variant="determinate"
        value={progress}
      />
      <Typography className={styles.limit}> {`Лимит ${formatter.format(limit)} USD`}</Typography>
    </Stack>
  );
};
