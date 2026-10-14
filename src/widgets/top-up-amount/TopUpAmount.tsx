import { Box } from "@mui/material";
import styles from "./TopUpAmount.module.css";
import { useState } from "react";
import InfoIcon from "@mui/icons-material/Info";
import { useTranslation } from "react-i18next";
import { CurrencySelectModal } from "@/features/select-currency";
import type { CurrencyCode } from "@/entities/currency";

interface TopUpAmountProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
}

const quickAmounts = [100, 500, 1000];

export const TopUpAmount = ({ currency, onCurrencyChange }: TopUpAmountProps) => {
  const { t, i18n } = useTranslation();
  const [amount, setAmount] = useState("");
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  const amountPlaceholder = new Intl.NumberFormat(i18n.language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(0);

  const handleValidationInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (/^[0-9.,]*$/.test(value)) {
      setAmount(value);
    }
  };

  return (
    <Box className={styles.topUpAmountContainer}>
      <p className={styles.primaryText}>{t("topUp.amount.title")}</p>

      <Box className={styles.amountBox}>
        <Box className={styles.amountCard}>
          <div className={styles.amountHeader}>
            <span className={styles.amountLabel}>{t("topUp.amount.enterAmount")}</span>

            <button
              type="button"
              className={styles.changeCurrency}
              onClick={() => setIsCurrencyOpen(true)}
            >
              {t("topUp.amount.changeCurrency")}
            </button>
          </div>

          <div className={styles.amountRow}>
            <span className={styles.currencySymbol}>{currency}</span>

            <input
              type="text"
              className={styles.amountValue}
              value={amount}
              onChange={handleValidationInput}
              placeholder={amountPlaceholder}
            />
          </div>
        </Box>

        <Box className={styles.quickAmounts}>
          {quickAmounts.map((item) => (
            <button
              className={styles.quickAmountsBtn}
              key={item}
              onClick={() => setAmount(String(item))}
            >
              {item} {currency}
            </button>
          ))}
        </Box>
      </Box>

      <Box className={styles.infoBox}>
        <InfoIcon className={styles.infoIcon} />

        <p className={styles.infoText}>
          {t("topUp.amount.minimumAmount")} 10,00 {currency}
        </p>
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
