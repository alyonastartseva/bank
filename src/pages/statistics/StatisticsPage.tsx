import { useSearchParams } from "react-router-dom";
import { Box, useMediaQuery } from "@mui/material";
import StatisticChart from "@/entities/statisticChart/StatisticChart";
import {
  useGetBalanceQuery,
  useGetMyAccountsQuery,
} from "@/entities/account/api/account-api";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import React, { useEffect, useState } from "react";
import TransactionTable from "@/widgets/transactionTable/TransactionTable.tsx";
import TransactionList from "@/widgets/transaction-list/TransactionList.tsx";
import { mockAccounts } from "./model/mockAccounts";
import { getMockCashFlow } from "./model/mockCashFlow";

export default function StatisticsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isDesktop = useMediaQuery("(min-width: 426px)");

  const { data: accountsData, isLoading: isAccountsLoading } = useGetMyAccountsQuery({
    page: 0,
    size: 20,
    sort: ["createdAt,DESC"],
  });

  const apiAccounts = accountsData?.content ?? [];
  const isUsingMockAccounts = apiAccounts.length === 0;
  const accountList = isUsingMockAccounts ? mockAccounts : apiAccounts;
  const [activeNetworkAccountId, setActiveNetworkAccountId] = useState<string>(
    localStorage.getItem("lastAccountId") ?? searchParams.get("accountId") ?? ""
  );

  const activeAccount =
    accountList.find((account) => account.externalId === activeNetworkAccountId) ??
    accountList[0];
  const accountId = activeAccount?.externalId ?? "";

  useEffect(() => {
    if (accountId && !isUsingMockAccounts) {
      localStorage.setItem("lastAccountId", accountId);
      setSearchParams({ accountId }, { replace: true });
    }
  }, [accountId, isUsingMockAccounts, setSearchParams]);

  const {
    data: balance,
    isLoading: isLoadingBalnce,
    error: errorBalance,
    refetch,
  } = useGetBalanceQuery(accountId, {
    skip: !accountId || isUsingMockAccounts,
  });

  const balanceData = isUsingMockAccounts
    ? activeAccount
      ? { currency: activeAccount.currency, balance: activeAccount.balance }
      : undefined
    : balance
      ? {
          currency: balance.currency,
          balance: balance.amount ?? balance.balance ?? 0,
        }
      : undefined;

  return (
    <Box className={layoutStyles.page}>
      <Box className={layoutStyles.container}>
        <div className={layoutStyles.stack}>
          <StatisticChart
            setActiveNetworkAccountId={setActiveNetworkAccountId}
            accountList={accountList}
            accountId={accountId}
            balance={balanceData}
            isLoadingBalnce={
              isUsingMockAccounts ? false : isAccountsLoading || isLoadingBalnce
            }
            errorBalance={isUsingMockAccounts ? undefined : errorBalance}
            onRefresh={isUsingMockAccounts ? undefined : refetch}
            cashFlowOverride={
              isUsingMockAccounts ? getMockCashFlow(accountId) : undefined
            }
          />
          {isDesktop ? <TransactionTable /> : <TransactionList />}
        </div>
      </Box>
    </Box>
  );
}
