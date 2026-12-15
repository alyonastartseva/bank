import { useOutletContext } from "react-router-dom";

import { useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import type { Card } from "@/entities/card/model/types";
import { CardLimits } from "@/widgets/card-limits/CardLimits";
import CardSettings from "@/widgets/CardSettings/CardSettings";
import { MonthlyLimit } from "@/widgets/monthly-limit";
import { TransactionLatest } from "@/widgets/transaction-latest";
import { RecentTransactions } from "@/widgets/transaction-list/RecentTransactions";

const CardDetailsPage = () => {
  const card = useOutletContext<Card>();
  const { data: accountsResponse } = useGetMyAccountsQuery();
  const accounts = accountsResponse?.content ?? [];
  const currency =
    accounts.find((account) => account.externalId === card.accountId)?.currency ??
    accounts[0]?.currency;

  return (
    <>
      <TransactionLatest accountId={card.accountId} />
      <RecentTransactions accountId={card.accountId} limit={3} />
      <MonthlyLimit />
      <CardLimits currency={currency} />
      <CardSettings cardId={card.cardId} />
    </>
  );
};

export default CardDetailsPage;
