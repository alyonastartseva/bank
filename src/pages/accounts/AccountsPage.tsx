import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import cardIcon from "@/shared/icons/card.svg";
import { useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import type { AccountCardData } from "@/shared/types/account";
import { AppRoutes } from "@/shared/config/routes";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { AccountsOverview } from "@/widgets/accounts-overview";
import {
  creditItems,
  currentAccountItems,
  depositItems,
  savingsItems,
} from "./accounts-data";
import styles from "./AccountsPage.module.css";

const AccountsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetMyAccountsQuery();

  const accountItems = useMemo(() => {
    const apiItems: AccountCardData[] = (data?.content ?? [])
      .filter((account) => account.status === "active")
      .map((account) => ({
        id: account.id,
        titleKey: "accountsPage.items.currentAccount",
        number: account.accountNumber,
        amount: account.balance.toLocaleString("ru-RU", {
          minimumFractionDigits: 2,
        }),
        currency: account.currency,
        color: account.currency === "RUB" ? "purple" : "blue",
        icon: cardIcon,
      }));
    return apiItems.length ? apiItems : currentAccountItems;
  }, [data]);

  return (
    <section className={styles.page}>
      <ProfileHeader />
      {isLoading && <p>{t("accounts.loading")}</p>}
      {isError && <p>{t("accounts.loadError")}</p>}
      <AccountsOverview
        title={t("accountsPage.title")}
        accountsTitle={t("accountsPage.accounts")}
        depositsTitle={t("accountsPage.deposits")}
        savingsTitle={t("accountsPage.savings")}
        creditsTitle={t("accountsPage.credits")}
        actions={{
          openAccount: t("accountsPage.openAccount"),
          openDeposit: t("accountsPage.openDeposit"),
          topUp: t("accountsPage.topUp"),
          transfer: t("accountsPage.transfer"),
        }}
        accountItems={accountItems}
        depositItems={depositItems}
        savingsItems={savingsItems}
        creditItems={creditItems}
        onTopUp={() => navigate(AppRoutes.TOP_UP)}
        onOpenAccount={() => navigate(AppRoutes.OPEN_ACCOUNT)}
        onProductClick={() => navigate(AppRoutes.ACCOUNTS_MANAGEMENT)}
      />
    </section>
  );
};

export default AccountsPage;
