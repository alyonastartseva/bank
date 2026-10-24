import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { LineChart } from "@mui/x-charts/LineChart";
import styles from "./StatisticChart.module.css";
import { useTranslation } from "react-i18next";
import {MenuItem, Select} from "@mui/material";
import type { SelectChangeEvent } from '@mui/material';
import type {
  Account,
} from "@/entities/account/model/types.ts";
interface StatisticChartProps {
  accountId?: string;
  balance?: { currency: string; balance: number };
  isLoading?: boolean;
  error?: unknown;
  onRefresh?: () => void;
  accountList: Account[];
  setFirstNetworkAccountId: (id: string) => void;
}

const useDataTransaction = () => {
  const { t } = useTranslation();
  const dataTransaction = [
    { month: t("data.oct"), spendings: 2.2 },
    { month: t("data.nov"), spendings: 5.3 },
    { month: t("data.dec"), spendings: 3.0 },
    { month: t("data.jan"), spendings: 6.8 },
    { month: t("data.feb"), spendings: 4.2 },
    { month: t("data.mar"), spendings: 8.6 },
  ];

  const months = dataTransaction.map((x) => x.month);
  const seriesData = dataTransaction.map((x) => x.spendings);

  return { months, seriesData };
};

export default function StatisticChart({
  balance,
  isLoading = false,
  error,
  accountId,
  accountList,
  setFirstNetworkAccountId,
}: StatisticChartProps) {
  const data = useDataTransaction();
  const { t } = useTranslation();
  const [selected, setSelected] = React.useState<string>(() => t("data.jan"));
  const [selectedAccount, setSelectedAccount] = React.useState<string>(accountId || "")
  const selectedIndex = data.months.indexOf(selected);
  const AccountNumber = accountList.map((account) => {return account.externalId})

  const getDisplayBalance = React.useMemo(() => {
    if (isLoading) {
      return t("common.loading");
    }

    if (error) {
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
  }, [balance, isLoading, error, t]);

  const handleSelectChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    setSelectedAccount(value);
    setFirstNetworkAccountId(value);
  }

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
          <Typography variant="body2" className={styles.labelAccount}>
            {t("accountsManagement.accountNumber")}:
          </Typography>
          <Select
            value={selectedAccount}
            className={styles.select}
            onChange={(event) => handleSelectChange(event)}
          >
            {AccountNumber.map((id) => (
              <MenuItem value={id}>{id}</MenuItem>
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
            "@media (min-width: 1025px)": {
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
          series={[
            {
              type: "line",
              data: data.seriesData,
              curve: "catmullRom",
              showMark: ({ index }) => index === selectedIndex,
              area: true,
            },
          ]}
          xAxis={[
            {
              scaleType: "point",
              data: data.months,
              tickLabelStyle: { display: "none" },
              disableTicks: true,
              disableLine: true,
            },
          ]}
          yAxis={[
            {
              min: 0,
              max: 10,
              disableLine: true,
              disableTicks: true,
              tickLabelStyle: { display: "none" },
            },
          ]}
          grid={{ horizontal: false, vertical: true }}
          margin={{ top: -20, right: 15, bottom: -10, left: -30 }}
        />
      </Box>

      <Box className={styles.months}>
        {data.months.map((m) => {
          const isActive = m === selected;

          return (
            <Box
              key={m}
              onClick={() => setSelected(m)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelected(m);
              }}
              className={`${styles.month} ${isActive ? styles.monthActive : ""}`}
            >
              {m}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
