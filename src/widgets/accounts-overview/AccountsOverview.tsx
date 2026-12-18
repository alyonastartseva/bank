import { useTranslation } from "react-i18next";
import addIcon from "@/shared/icons/Add.svg";
import loanIcon from "@/shared/icons/loan.svg";
import receiveIcon from "@/shared/icons/receive.svg";
import sendIcon from "@/shared/icons/send.svg";
import type { AccountCardData } from "@/shared/types/account";
import { AccountAction } from "./AccountAction";
import { ProductCard } from "./ProductCard";
import styles from "./AccountsOverview.module.css";

type ProductSectionProps = {
  title: string;
  items: AccountCardData[];
  showAllText?: string;
  onItemClick?: (item: AccountCardData) => void;
};

const ProductSection = ({
  title,
  items,
  showAllText,
  onItemClick,
}: ProductSectionProps) => (
  <section className={styles.section}>
    <div className={styles.sectionHeader}>
      <h2>{title}</h2>
      {showAllText && (
        <button type="button" className={styles.showAllButton}>
          {showAllText}
        </button>
      )}
    </div>
    <div className={styles.products}>
      {items.map((item) => (
        <ProductCard key={item.id} item={item} onClick={() => onItemClick?.(item)} />
      ))}
    </div>
  </section>
);

type AccountsOverviewProps = {
  title: string;
  accountsTitle: string;
  depositsTitle: string;
  savingsTitle: string;
  creditsTitle: string;
  actions: {
    openAccount: string;
    openDeposit: string;
    topUp: string;
    transfer: string;
  };
  accountItems: AccountCardData[];
  depositItems: AccountCardData[];
  savingsItems: AccountCardData[];
  creditItems: AccountCardData[];
  onTopUp?: () => void;
  onOpenAccount?: () => void;
  onProductClick?: (item: AccountCardData) => void;
};

export const AccountsOverview = ({
  title,
  accountsTitle,
  depositsTitle,
  savingsTitle,
  creditsTitle,
  actions,
  accountItems,
  depositItems,
  savingsItems,
  creditItems,
  onTopUp,
  onOpenAccount,
  onProductClick,
}: AccountsOverviewProps) => {
  const { t } = useTranslation();
  const actionItems = [
    { icon: addIcon, title: actions.openAccount, key: "openAccount" },
    { icon: loanIcon, title: actions.openDeposit, key: "openDeposit" },
    { icon: receiveIcon, title: actions.topUp, key: "topUp" },
    { icon: sendIcon, title: actions.transfer, key: "transfer" },
  ] as const;

  return (
    <div className={styles.overview}>
      <header className={styles.header}>
        <h1>{title}</h1>
        <p>{t("accountsPage.subtitle")}</p>
      </header>

      <div className={styles.actions}>
        {actionItems.map((item) => (
          <AccountAction
            key={item.key}
            icon={<img src={item.icon} alt="" />}
            title={item.title}
            subtitle={t(`accountsPage.actionSubtitles.${item.key}`)}
            onClick={item.key === "topUp" ? onTopUp : item.key === "openAccount" ? onOpenAccount : undefined}
          />
        ))}
      </div>

      <ProductSection
        title={accountsTitle}
        items={accountItems}
        onItemClick={onProductClick}
      />
      <ProductSection
        title={depositsTitle}
        items={depositItems}
        showAllText={t("accountsPage.showAll.deposits")}
        onItemClick={onProductClick}
      />
      <ProductSection
        title={savingsTitle}
        items={savingsItems}
        showAllText={t("accountsPage.showAll.savings")}
        onItemClick={onProductClick}
      />
      <ProductSection
        title={creditsTitle}
        items={creditItems}
        showAllText={t("accountsPage.showAll.credits")}
        onItemClick={onProductClick}
      />
    </div>
  );
};
