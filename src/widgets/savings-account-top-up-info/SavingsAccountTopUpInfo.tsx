import { useTranslation } from "react-i18next";
import { topUpInfoCards } from "../savings-account-top-up/model";
import styles from "./SavingsAccountTopUpInfo.module.css";

export const SavingsAccountTopUpInfo = () => {
  const { t } = useTranslation();

  return (
    <aside className={styles.column}>
      {topUpInfoCards.map(({ icon: Icon, title, text }) => (
        <section className={styles.card} key={title}>
          <div className={styles.icon}>
            <Icon />
          </div>
          <div>
            <h2>{t(title)}</h2>
            <p>{t(text)}</p>
          </div>
        </section>
      ))}
    </aside>
  );
};
