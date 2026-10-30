import { useSearchParams } from "react-router-dom";
import { Box, useMediaQuery } from "@mui/material";
import StatisticChart from "@/entities/statisticChart/StatisticChart";
import {
  useGetBalanceQuery,
  useGetMyAccountsQuery,
} from "@/entities/account/api/account-api";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import React, {useEffect, useState} from "react";
import TransactionTable from "@/widgets/transactionTable/TransactionTable.tsx";
import TransactionList from "@/widgets/transaction-list/TransactionList.tsx";

export default function StatisticsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isDesktop = useMediaQuery("(min-width: 426px)");

  const { data: accountsData, isLoading: isAccountsLoading } = useGetMyAccountsQuery({
    page: 0,
    size: 20,
    sort: ["createdAt,DESC"],
  });

  const accountList = accountsData?.content || [];
  const [activeNetworkAccountId, setActiveNetworkAccountId] = useState<string>(
    localStorage.getItem("lastAccountId") ??
    searchParams.get("accountId") ??
    ""
  );

  useEffect(() => {
    if (!activeNetworkAccountId && accountList.length > 0) {
      setActiveNetworkAccountId(accountList[0].externalId);
    }
  }, [accountList, activeNetworkAccountId]);

  const accountId = activeNetworkAccountId;

  useEffect(() => {
    if (accountId) {
      localStorage.setItem("lastAccountId", accountId);
      setSearchParams({ accountId }, { replace: true });
    }
  }, [accountId, setSearchParams]);

  const {
    data: balance,
    isLoading: isLoadingBalnce,
    error: errorBalance,
    refetch,
  } = useGetBalanceQuery(accountId, {
    skip: !accountId,
  });


  const balanceData = balance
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
            isLoadingBalnce={isAccountsLoading || isLoadingBalnce}
            errorBalance={errorBalance}
            onRefresh={refetch}
          />
          {isDesktop ? <TransactionTable /> : <TransactionList />}
        </div>
      </Box>
    </Box>
  );
}
