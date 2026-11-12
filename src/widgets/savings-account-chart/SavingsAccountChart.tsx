import { LineChart } from "@mui/x-charts/LineChart";
import { useTranslation } from "react-i18next";
import styles from "./SavingsAccountChart.module.css";
import { getChartMax, periodData, periodMonths } from "./utils";
import type { SavingsAccountPeriod } from "./utils";

interface SavingsAccountChartProps {
  period: SavingsAccountPeriod;
}

export const SavingsAccountChart = ({ period }: SavingsAccountChartProps) => {
  const { t } = useTranslation();
  const months = periodMonths[period].map((month) =>
    t(`savingsAccountPage.chart.months.${month}`)
  );
  const data = periodData[period];
  const chartMax = getChartMax(data);

  return (
    <div className={styles.root}>
      <LineChart
        className={styles.chart}
        height={190}
        series={[
          {
            data,
            area: true,
            curve: "catmullRom",
            color: "var(--color-primary)",
            showMark: true,
          },
        ]}
        xAxis={[{ scaleType: "point", data: months, disableTicks: true }]}
        yAxis={[
          {
            min: 0,
            max: chartMax,
            disableTicks: true,
            colorMap: {
              type: "continuous",
              min: 0,
              max: chartMax,
              color: ["rgba(0, 102, 255, 0)", "rgba(0, 102, 255, 0.5)"],
            },
          },
        ]}
        grid={{ horizontal: true }}
        margin={{ top: 8, right: 8, bottom: 14, left: 0 }}
        sx={{
          "& .MuiChartsLegend-root": { display: "none" },
          "& .MuiChartsAxis-line": { stroke: "var(--color-border-primary)" },
          "& .MuiChartsAxis-tick": { stroke: "var(--color-border-primary)" },
          "& .MuiChartsAxis-tickLabel": {
            fill: "var(--color-text-secondary)",
            fontSize: "var(--font-sm)",
          },
          "& .MuiChartsGrid-line": { stroke: "var(--color-chart-grid)" },
          "& .MuiAreaElement-root": { fillOpacity: 1 },
          "& .MuiLineElement-root": { strokeWidth: 3 },
          "& .MuiMarkElement-root": { stroke: "var(--color-paper-bg)", strokeWidth: 2 },
        }}
        aria-label={t("savingsAccountPage.chart.title")}
      />
    </div>
  );
};

export type { SavingsAccountPeriod } from "./utils";
