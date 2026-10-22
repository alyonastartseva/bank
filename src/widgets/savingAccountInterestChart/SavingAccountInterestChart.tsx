import { LineChart } from "@mui/x-charts/LineChart";
import {Box, Typography, Select, MenuItem} from "@mui/material";
import styles from "./SavingAccountInterestChart.module.css"
import {useTranslation} from "react-i18next";
import {useState} from "react";
import {mockData} from "@/pages/savings-account-interest/MockDataSAI.ts";

type MockDataChart = {
  month: string
  value: number
}

function SavingAccountInterestChart() {

  const { t } = useTranslation();

  // Выбранный период: по умолчанию 6 месяцев
  const [selectedPeriod, setSelectedPeriod] = useState<number>(6);

  // Переводим названия месяцев
  const chartData: MockDataChart[] = mockData.map((item) => ({
    month: t(`data.${item.month}`),
    value: item.value,
  }));

  // Находим индекс последнего месяца с данными
  let lastDataIndex = chartData.length - 1;

  while (lastDataIndex >= 0 && chartData[lastDataIndex].value === 0){
    lastDataIndex--;
  }

  // Выбираем последние месяцы в соответствии с периодом
  const visibleData = chartData.slice(
    Math.max(0, lastDataIndex - selectedPeriod + 1),
    lastDataIndex + 1,
  );

  return (
    <Box className={styles.container}>
      <Box className={styles.containerSelect}>
        <Typography variant="h6" className={styles.title}>
          {t("savingsInterest.chart.title")}
        </Typography>

        <Select value={selectedPeriod}
                size="small"
                className={styles.select}
                onChange={(event) =>
                {
                  const value = Number(event.target.value);
                  setSelectedPeriod(value);
                }}
        >
          <MenuItem value={3}>{t("savingsInterest.chart.period.threeMonths")}</MenuItem>
          <MenuItem value={6}>{t("savingsInterest.chart.period.sixMonths")}</MenuItem>
          <MenuItem value={12}>{t("savingsInterest.chart.period.twelveMonths")}</MenuItem>
        </Select>
      </Box>
      <LineChart
        height={250}
        margin={{
          right: 34,
        }}
        xAxis={[
          {
            scaleType: "point",
            data: visibleData.map((item) => item.month),
            tickLabelStyle: {
              fill: "var(--color-text-primary)",
              fontSize: "var(--font-xs)",
            },
            disableLine: true,
            disableTicks: true,
          },
        ]}
        yAxis={[
          {
            min: -300,
            max: 4000,
            tickNumber: 5,
            width: 55,
            tickLabelStyle: {
              fill: "var(--color-text-primary)",
              fontSize: "var(--font-xs)",
              transform: "translateX(-6px)"
            },
            disableLine: true,
            disableTicks: true,
          },
        ]}
        series={[
          {
            data: visibleData.map((item) => item.value),
            color: "#0085FF",
            area: true,
            showMark: true,
            curve: "linear",
          },
        ]}
        grid={{
          horizontal: true,
        }}
        hideLegend
        className={styles.chart}
        sx={{
          "& .MuiLineChart-markAnimate": {
            r: 3,
            fill: "#0085FF"
          },

          "& .MuiLineChart-area": {
            fill: "#0085FF",
            opacity: 0.2,
          },

          "& .MuiChartsGrid-line": {
            stroke: "var(--color-border)",
            strokeWidth: 1,
          },

        }}
      />
    </Box>
  );
}

export default SavingAccountInterestChart;