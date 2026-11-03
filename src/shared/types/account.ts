export type AccountCardData = {
  id: string;
  titleKey: string;
  number: string;
  amount: string;
  currency: string;
  color: "blue" | "purple" | "green" | "gray";
  icon: string;
  rate?: string;
  rateLabelKey?: string;
  payment?: string;
  paymentDateKey?: string;
};
