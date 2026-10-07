import { Slider, Box } from "@mui/material";
import styles from "./LoanTerm.module.css";
import { useTranslation } from "react-i18next";

interface LoanTermProps {
  value: number;
  onChange: (value: number) => void;
}

export const LoanTerm = ({ value, onChange }: LoanTermProps) => {
  const { t } = useTranslation();
  const handleLimitChange = (_event: Event, newValue: number | number[]) => {
    if (typeof newValue === "number") {
      onChange(newValue);
    }
  };

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <Box className={styles.info}>
          <p className={styles.label}>{t("loanApplication.term.title")}</p>

          <p className={styles.currentAmount}>
            {" "}
            {t("loanApplication.term.months", { count: value })}
          </p>
        </Box>

        <Slider value={value} onChange={handleLimitChange} min={6} max={60} step={1} />

        <Box className={styles.labels}>
          <span>{t("loanApplication.term.months", { count: 6 })}</span>
          <span>{t("loanApplication.term.months", { count: 60 })}</span>
        </Box>
      </Box>
    </Box>
  );
};
