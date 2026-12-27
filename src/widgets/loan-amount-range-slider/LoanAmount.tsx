import { Slider, Box } from "@mui/material";
import styles from "./LoanAmount.module.css";
import { useTranslation } from "react-i18next";
import { formatCurrency } from "@/shared/lib/validation/formatters";
import { useState } from "react";
import { CurrencySelectModal } from "@/features/select-currency";
import type { CurrencyCode } from "@/entities/currency";

interface LoanAmountProps {
  value: number;
  currency: CurrencyCode;
  onChange: (value: number) => void;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export const LoanAmount = ({
  value,
  currency,
  onChange,
  onCurrencyChange,
}: LoanAmountProps) => {
  const { t, i18n } = useTranslation();
  const handleLimitChange = (_event: Event, newValue: number | number[]) => {
    if (typeof newValue === "number") {
      onChange(newValue);
    }
  };
  const [modalOpened, setModalOpened] = useState(false);
  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <Box className={styles.info}>
          <Box className={styles.row}>
            <p className={styles.label}>{t("loanApplication.amount.title")}</p>

            <button
              className={styles.changeCurrencyBtn}
              onClick={() => {
                setModalOpened(true);
              }}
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

      {modalOpened && (
        <CurrencySelectModal
          open={modalOpened}
          selectedCode={currency}
          onClose={() => setModalOpened(false)}
          onConfirm={(currency) => {
            onCurrencyChange(currency);
            setModalOpened(false);
          }}
        />
      )}
    </Box>
  );
};
