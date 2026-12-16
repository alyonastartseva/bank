import { useTranslation } from "react-i18next";
import { topUpAccountIcon } from "../savings-account-top-up/model";
import styles from "./SavingsAccountTopUpAccount.module.css";

export const SavingsAccountTopUpAccount = () => {
  const { t } = useTranslation();
  const AccountIcon = topUpAccountIcon;

  return (
    <section className={styles.card}>
      <div className={styles.accountIcon}>
        <AccountIcon />
      </div>
      <div>
        <strong>{t("savingsTopUp.account.title")}</strong>
        <span>{t("savingsTopUp.account.number")}</span>
        <b>{t("savingsTopUp.account.balance")}</b>
      </div>
      <div className={styles.rate}>
        <span>{t("savingsTopUp.account.rateLabel")}</span>
        <b>{t("savingsTopUp.account.rate")}</b>
      </div>
    </section>
  );
};
