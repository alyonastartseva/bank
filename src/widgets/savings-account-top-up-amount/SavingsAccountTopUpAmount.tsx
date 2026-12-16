import { useTranslation } from "react-i18next";
import styles from "./SavingsAccountTopUpAmount.module.css";

interface SavingsAccountTopUpAmountProps {
  amount: string;
  onChange: (amount: string) => void;
}

export const SavingsAccountTopUpAmount = ({
  amount,
  onChange,
}: SavingsAccountTopUpAmountProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.section}>
      <h2>{t("savingsTopUp.amount.title")}</h2>
      <label className={styles.amount}>
        <input
          value={amount}
          onChange={(event) => onChange(event.target.value)}
          inputMode="decimal"
          aria-label={t("savingsTopUp.amount.title")}
        />
        <span>USD</span>
      </label>
      <small>{t("savingsTopUp.amount.hint")}</small>
    </section>
  );
};
