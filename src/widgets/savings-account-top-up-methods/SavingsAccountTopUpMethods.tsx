import { useTranslation } from "react-i18next";
import type { TopUpMethod } from "../savings-account-top-up/model";
import { topUpMethods } from "../savings-account-top-up/model";
import styles from "./SavingsAccountTopUpMethods.module.css";

interface SavingsAccountTopUpMethodsProps {
  method: TopUpMethod;
  onChange: (method: TopUpMethod) => void;
}

export const SavingsAccountTopUpMethods = ({
  method,
  onChange,
}: SavingsAccountTopUpMethodsProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.section}>
      <h2>{t("savingsTopUp.methods.title")}</h2>
      <div className={styles.methods}>
        {topUpMethods.map(({ id, icon: Icon }) => (
          <button
            type="button"
            key={id}
            className={method === id ? styles.methodActive : styles.method}
            onClick={() => onChange(id)}
          >
            <Icon />
            <span>{t(`savingsTopUp.methods.items.${id}`)}</span>
          </button>
        ))}
      </div>
    </section>
  );
};
