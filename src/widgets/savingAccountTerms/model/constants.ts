import type { SavingsConditionItem } from "./types";

export const getSavingsDetailsItems = (
  t: (key: string) => string
): SavingsConditionItem[] => [
  {
    id: "rate",
    title: t("savingsConditions.details.rateTitle"),
    desc: t("savingsConditions.details.rateDesc"),
  },
  {
    id: "min-amount",
    title: t("savingsConditions.details.minAmountTitle"),
    desc: t("savingsConditions.details.minAmountDesc"),
  },
  {
    id: "deposit",
    title: t("savingsConditions.details.depositTitle"),
    desc: t("savingsConditions.details.depositDesc"),
  },
  {
    id: "withdrawal",
    title: t("savingsConditions.details.withdrawalTitle"),
    desc: t("savingsConditions.details.withdrawalDesc"),
  },
  {
    id: "insurance",
    title: t("savingsConditions.details.insuranceTitle"),
    desc: t("savingsConditions.details.insuranceDesc"),
  },
];
