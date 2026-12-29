import type {
  CashFlowResponse,
  CashFlowTimelineItem,
} from "@/entities/transaction/model/transactionCashFlow.types";
import { mockAccounts } from "./mockAccounts";

const baseTimeline: CashFlowTimelineItem[] = [
  { periodStart: "2026-07-01", income: 42000, expense: 31000, netChange: 11000 },
  { periodStart: "2026-08-01", income: 48000, expense: 35000, netChange: 13000 },
  { periodStart: "2026-09-01", income: 45000, expense: 39000, netChange: 6000 },
  { periodStart: "2026-10-01", income: 52000, expense: 41000, netChange: 11000 },
  { periodStart: "2026-11-01", income: 56000, expense: 44000, netChange: 12000 },
  { periodStart: "2026-12-01", income: 61000, expense: 47000, netChange: 14000 },
];

const accountScale: Record<string, number> = {
  "•••• 5832": 0.04,
  "•••• 2098": 1,
  "•••• 7431": 0.1,
};

export const getMockCashFlow = (accountId: string): CashFlowResponse | undefined => {
  const account = mockAccounts.find((item) => item.externalId === accountId);
  if (!account) {
    return undefined;
  }

  const scale = accountScale[accountId] ?? 1;
  const timeline = baseTimeline.map((item) => ({
    ...item,
    income: Math.round(item.income * scale),
    expense: Math.round(item.expense * scale),
    netChange: Math.round(item.netChange * scale),
  }));

  const income = timeline.reduce((sum, item) => sum + item.income, 0);
  const expense = timeline.reduce((sum, item) => sum + item.expense, 0);

  return {
    accountId,
    currency: account.currency,
    from: timeline[0].periodStart,
    to: timeline[timeline.length - 1].periodStart,
    interval: "MONTH",
    summary: {
      income,
      expense,
      netChange: income - expense,
      transactionCount: timeline.length * 8,
    },
    timeline,
    expenseCategories: [],
    topMerchants: [],
  };
};
