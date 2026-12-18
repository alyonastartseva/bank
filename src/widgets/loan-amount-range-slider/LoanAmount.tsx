import { Slider, Box } from "@mui/material";
import styles from "./LoanAmount.module.css";
import { useTranslation } from "react-i18next";
import { formatCurrency } from "@/shared/lib/validation/formatters";
import { CurrencySelectModal } from "@/features/select-currency";
import type { CurrencyCode } from "@/entities/currency";
import { useState } from "react";

interface LoanAmountProps {
  value: number;
  currency: CurrencyCode;
  onChange: (value: number) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
}

export const LoanAmount = ({
  value,
  currency,
  onChange,
  onCurrencyChange,
}: LoanAmountProps) => {
  const { t, i18n } = useTranslation();
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const handleLimitChange = (_event: Event, newValue: number | number[]) => {
    if (typeof newValue === "number") {
      onChange(newValue);
    }
  };
  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <Box className={styles.info}>
          <Box className={styles.row}>
            <p className={styles.label}>{t("loanApplication.amount.title")}</p>

            <button
              type="button"
              className={styles.changeCurrencyBtn}
              onClick={() => setIsCurrencyOpen(true)}
            >
              {t("loanApplication.amount.changeCurrency")}
            </button>
          </Box>

          <Box className={styles.row}>
            <p className={styles.currentAmount}>
              {formatCurrency(value, currency, i18n.language)}
            </p>

            <p className={styles.available}>
              {t("loanApplication.amount.availableUpTo")}{" "}
              {formatCurrency(50000, currency, i18n.language)}
            </p>
          </Box>
        </Box>

        <Slider
          value={value}
          onChange={handleLimitChange}
          min={1000}
          max={50000}
          step={100}
        />

        <Box className={styles.labels}>
          <span>{formatCurrency(1000, currency, i18n.language)}</span>
          <span>{formatCurrency(50000, currency, i18n.language)}</span>
        </Box>
      </Box>
      <CurrencySelectModal
        open={isCurrencyOpen}
        selectedCode={currency}
        onClose={() => setIsCurrencyOpen(false)}
        onConfirm={(code) => {
          onCurrencyChange(code);
          setIsCurrencyOpen(false);
        }}
      />
    </Box>
  );
};
