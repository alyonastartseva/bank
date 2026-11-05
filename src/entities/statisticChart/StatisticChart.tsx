import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { LineChart } from "@mui/x-charts/LineChart";
import styles from "./StatisticChart.module.css";
import { useTranslation } from "react-i18next";
import {MenuItem, Select, useMediaQuery} from "@mui/material";
import type { SelectChangeEvent } from '@mui/material';
import type {
  Account,
} from "@/entities/account/model/types.ts";
import {
  useGetCashFlowQuery
} from "@/entities/transaction/api/transaction.api.ts";
import {useMemo, useState} from "react";

interface StatisticChartProps {
  accountId?: string;
  balance?: { currency: string; balance: number };
  isLoadingBalnce?: boolean;
  errorBalance?: unknown;
  onRefresh?: () => void;
  accountList: Account[];
  setActiveNetworkAccountId: (id: string) => void;
}

interface TransactionTimelineItem {
  periodStart: string;
  income: number;
  expense: number;
  netChange: number;
}

interface UseDataTransactionArg {
  timeline?: TransactionTimelineItem[];
}

const useDataTransaction = ({ timeline }: UseDataTransactionArg) => {
  const { i18n } = useTranslation();

  const data = useMemo(() => {
    const language = i18n.resolvedLanguage ?? "en";
    const locale = language === "jp" ? "ja-JP" : language;

    return (timeline ?? []).map((item: TransactionTimelineItem) => {
      const month = item.periodStart.slice(0, 7);
      const [year, monthNumber] = month.split("-").map(Number);
      const date = new Date(year, monthNumber - 1, 1);
      const monthLabel = new Intl.DateTimeFormat(locale, {
        month: "short",
      }).format(date);

      return {
        ...item,
        month,
        monthLabel,
      };
    });

  }, [timeline, i18n.resolvedLanguage]);
  return { data };
};

export default function StatisticChart({
  balance,
  isLoadingBalnce = false,
  errorBalance,
  accountId,
  accountList,
  setActiveNetworkAccountId,
}: StatisticChartProps) {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery("(min-width: 426px)");
  const [selectedIndex, setSelectedIndex] = useState(4);
  const [selectedAccount, setSelectedAccount] = React.useState<string>(accountId || "");
  const AccountNumberList = accountList.map((account) => {return account.externalId});
  const todayDate = new Date().toISOString().split('T')[0];
  const pastDate = new Date();
  pastDate.setMonth(pastDate.getMonth() - 5);
  const formattedPastDate = pastDate.toISOString().split("T")[0];

  const { data: analyticsData } = useGetCashFlowQuery({
    accountId: selectedAccount,
    from: `${formattedPastDate}T00:00:00Z`,
    to: `${todayDate}T00:00:00Z`,
    interval: "MONTH",
    currency: "RUB",
    timezone: "Europe/Moscow"
  },
  {
    skip: !selectedAccount,
  });

  console.log(analyticsData);

  const { data } = useDataTransaction({
    timeline: analyticsData?.timeline,
  });

  const getDisplayBalance = React.useMemo(() => {
    if (isLoadingBalnce) {
      return t("common.loading");
    }

    if (errorBalance) {
      return t("transactionLatest.errorMessage");
    }

    if (!balance) {
      return t("transactionLatest.errorMessage");
    }

    const balanceValue = balance.balance;

    if (balanceValue === undefined || balanceValue === null) {
      return `${balance.currency || ""} 0.00`;
    }

    if (typeof balanceValue !== "number") {
      return `${balance.currency || ""} 0.00`;
    }

    return `${balance.currency || ""} ${balanceValue.toFixed(2)}`;
  }, [balance, isLoadingBalnce, errorBalance, t]);

  const handleSelectChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    setSelectedAccount(value);
    setActiveNetworkAccountId(value);
  }

  const maxValue = Math.max(
    ...data.map((item) => item.income),
    0
  );
  const yAxisMax = maxValue === 0 ? 1 : maxValue * 1.2;

  return (
    <Box className={styles.root}>
      <Box className={styles.balanceBlock}>
        <Typography
          variant="body2"
          className={styles.label}
          sx={{
            fontSize: "14px",
            "@media (min-width: 1025px)": {
              fontSize: "18px",
            },
          }}
        >
          {t("accountsManagement.balance")}
        </Typography>
        <Box className={styles.containerFlex}>
          {
            isDesktop &&
            <Typography variant="body2" className={styles.labelAccount}>
              {t("accountsManagement.accountNumber")}:
            </Typography>
          }

          <Select
            value={selectedAccount}
            className={styles.select}
            onChange={(event) => handleSelectChange(event)}
          >
            {AccountNumberList.map((id) => (
              <MenuItem key={id} value={id}>{id}</MenuItem>
            ))}
          </Select>
        </Box>

        <Typography
          className={styles.balance}
          sx={{
            fontSize: "18px",
            fontWeight: 500,
            "@media (min-width: 426px)": {
              fontSize: "28px",
              fontWeight: 600,
            },
            "@media (min-width: 1068px)": {
              fontSize: "42px",
              fontWeight: 600,
            },
          }}
        >
          {getDisplayBalance}
        </Typography>
      </Box>

      <Box className={styles.chartWrap}>
        <LineChart
          className={styles.chart}
          dataset={data}
          margin={{
            top: 10,
            bottom: 10,
            left: 5,
            right: 5,
          }}
          series={[
            {
              type: "line",
              dataKey: "income",
              curve: "catmullRom",
              area: true,
              showMark: ({ index }) => index === selectedIndex,
            },
          ]}

          xAxis={[
            {
              scaleType: "point",
              dataKey: "monthLabel",
              tickLabelStyle: { display: "none" },
              disableTicks: true,
              disableLine: true,
            },
          ]}

          yAxis={[
            {
              min: -1,
              max: yAxisMax,
              disableLine: true,
              disableTicks: true,
              tickLabelStyle: { display: "none" },
            },
          ]}
          grid={{ horizontal: false, vertical: true }}
        />
      </Box>

      <Box className={styles.months}>
        {data.map((m, index) => {
          const isActive = index === selectedIndex;

          return (
            <Box
              key={m.periodStart}
              onClick={() => setSelectedIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedIndex(index);
                }
              }}
              className={`${styles.month} ${isActive ? styles.monthActive : ""}`}
            >
              {m.monthLabel}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
