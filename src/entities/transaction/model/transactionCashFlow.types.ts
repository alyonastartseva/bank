
export type CashFlowInterval = "DAY" | "WEEK" | "MONTH";

export interface CashFlowSummary {
  income: number;
  expense: number;
  netChange: number;
  transactionCount: number;
}


export interface CashFlowTimelineItem {
  periodStart: string;
  income: number;
  expense: number;
  netChange: number;
}

export interface CashFlowExpenseCategory {
  code: string;
  name: string;
  amount: number;
  transactionCount: number;
  sharePercent: number;
}

export interface CashFlowTopMerchant {
  merchantName: string;
  amount: number;
  transactionCount: number;
}

export interface CashFlowResponse {
  accountId: string;
  currency: string;
  from: string;
  to: string;
  interval: CashFlowInterval;
  summary: CashFlowSummary;
  timeline: CashFlowTimelineItem[];
  expenseCategories: CashFlowExpenseCategory[];
  topMerchants: CashFlowTopMerchant[];
}

export interface CashFlowParams {
  accountId: string;
  from: string;
  to: string;
  interval: CashFlowInterval;
  currency: string;
  timezone: string;
}