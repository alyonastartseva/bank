import { Box, Typography } from "@mui/material";
import { LimitItem } from "./LimitItem";
import styles from "./CardLimits.module.css";

export const CardLimits = () => {
  const dataLimitItems = [
    {
      id: 1,
      title: "Траты в день",
      remaining: 3541.35,
      limit: 6000.0,
    },
    {
      id: 2,
      title: "Снятие наличных в день",
      remaining: 1000.0,
      limit: 1000.0,
    },
    {
      id: 3,
      title: "Траты в месяц",
      remaining: 8541.35,
      limit: 11000.0,
    },
  ];
  return (
    <Box className={styles.wrapper}>
      <Typography
        className={styles.title}
        sx={{
          fontSize: "var(--font-md)",
          fontWeight: 600,
        }}
      >
        Лимиты по карте
      </Typography>
      <Box className={styles.card}>
        <Box className={styles.items}>
          {dataLimitItems.map((item) => (
            <LimitItem
              key={item.id}
              title={item.title}
              remaining={item.remaining}
              limit={item.limit}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};
