import type { TransactionDirection } from "./transactionDirection";
import type { TransactionStatus } from "./transactionStatus";

export interface TransactionViewModel {
  id: string;
  icon: string;
  name: string;
  category: string;
  price: string;
}

export interface TransactionDetailsViewModel {
  id: string;
  icon: string;
  name: string;
  category: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  createdAt: string;
  sourceAccountId: string;
  description: string;
  direction?: TransactionDirection;
}
