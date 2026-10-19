import { useTranslation } from "react-i18next";
import type { AccountCardData } from "@/shared/types/account";
import styles from "./AccountsOverview.module.css";

type ProductCardProps = {
  item: AccountCardData;
  onClick?: () => void;
};

export const ProductCard = ({ item, onClick }: ProductCardProps) => {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      className={`${styles.productCard} ${styles[item.color]}`}
      onClick={onClick}
    >
      <span className={styles.productIcon} aria-hidden="true">
        <img src={item.icon} alt="" />
      </span>
      <span className={styles.productMain}>
        <span className={styles.productTitle}>{t(item.titleKey)}</span>
        <span className={styles.productNumber}>{item.number}</span>
        <span className={styles.productAmount}>
          {item.amount} {item.currency}
        </span>
      </span>
      {(item.rate || item.payment) && (
        <span className={styles.productExtra}>
          {item.rate && <strong>{item.rate}</strong>}
          {item.rateLabelKey && <span>{t(item.rateLabelKey)}</span>}
          {item.payment && (
            <span className={styles.payment}>
              <span className={styles.paymentLabel}>
                {t("accountsPage.payment")}
              </span>{" "}
              <strong>{item.payment}</strong>
            </span>
          )}
          {item.paymentDateKey && (
            <span className={styles.paymentDate}>{t(item.paymentDateKey)}</span>
          )}
        </span>
      )}
      <span className={styles.arrow} aria-hidden="true" />
    </button>
  );
};
