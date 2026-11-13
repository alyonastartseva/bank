import { ArrowForward, SavingsOutlined } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import styles from "./SavingsAccountSummary.module.css";

interface SavingsAccountSummaryProps {
  onDetails: () => void;
}

export const SavingsAccountSummary = ({ onDetails }: SavingsAccountSummaryProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.card}>
      <div className={styles.cardTitle}>
        <div className={styles.roundIcon}>
          <SavingsOutlined />
        </div>
        <div>
          <h2>{t("savingsAccountPage.account.title")}</h2>
          <p>{t("savingsAccountPage.account.number")}</p>
          <strong>{t("savingsAccountPage.account.balance")}</strong>
        </div>
      </div>
      <div className={styles.accountMeta}>
        <div>
          <span>{t("savingsAccountPage.account.rateLabel")}</span>
          <b>{t("savingsAccountPage.account.rate")}</b>
        </div>
        <div>
          <span>{t("savingsAccountPage.account.termLabel")}</span>
          <b>{t("savingsAccountPage.account.term")}</b>
        </div>
      </div>
      <button type="button" className={styles.detailsLink} onClick={onDetails}>
        {t("savingsAccountPage.account.more")} <ArrowForward />
      </button>
    </section>
  );
};
