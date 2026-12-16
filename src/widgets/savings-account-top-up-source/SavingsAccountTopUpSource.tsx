import { Add } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { topUpSourceIcon } from "../savings-account-top-up/model";
import styles from "./SavingsAccountTopUpSource.module.css";

export const SavingsAccountTopUpSource = () => {
  const { t } = useTranslation();
  const SourceIcon = topUpSourceIcon;

  return (
    <section className={styles.source}>
      <h2>{t("savingsTopUp.source.title")}</h2>
      <button type="button" className={styles.sourceSelect}>
        <span className={styles.sourceIcon}>
          <SourceIcon />
        </span>
        <span>
          <b>{t("savingsTopUp.source.card")}</b>
          <small>{t("savingsTopUp.source.number")}</small>
        </span>
        <span className={styles.sourceArrow} aria-hidden="true" />
      </button>
      <button type="button" className={styles.addCard}>
        <Add />
        {t("savingsTopUp.source.add")}
      </button>
    </section>
  );
};
