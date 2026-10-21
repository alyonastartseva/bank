import { LineChart } from "@mui/x-charts/LineChart";
import {Box, Typography, Select, MenuItem} from "@mui/material";
import styles from "./SavingAccountInterestChart.module.css"
import {useTranslation} from "react-i18next";
import {margin} from "@mui/system";

const values = [850, 1200, 1550, 1900, 2200, 3150];

function SavingAccountInterestChart() {

  const {t} = useTranslation();

  const months = [
    t("data.apr"),
    t("data.may"),
    t("data.jun"),
    t("data.jul"),
    t("data.aug"),
    t("data.sep"),
  ];

  return (
    <Box className={styles.container}>
      <Box className={styles.containerSelect}>
        <Typography variant="h6" className={styles.title}>
          {t("savingsInterest.chart.title")}
        </Typography>

        <Select defaultValue={6} size="small" className={styles.select} >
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
            data: months,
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
            data: values,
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