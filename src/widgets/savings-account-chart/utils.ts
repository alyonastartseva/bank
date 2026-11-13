export type SavingsAccountPeriod = "sixMonths" | "year";

export const periodData: Record<SavingsAccountPeriod, number[]> = {
  sixMonths: [1800, 2800, 3400, 3900, 4200, 5420],
  year: [1100, 1500, 2000, 2400, 2900, 3300, 3600, 3900, 4200, 4550, 4900, 5420],
};

export const periodMonths: Record<SavingsAccountPeriod, string[]> = {
  sixMonths: ["apr", "may", "jun", "jul", "aug", "sep"],
  year: ["oct", "nov", "dec", "jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep"],
};

export const getChartMax = (data: number[]) => {
  const max = Math.max(...data, 0);
  return Math.max(1000, Math.ceil((max * 1.1) / 1000) * 1000);
};
