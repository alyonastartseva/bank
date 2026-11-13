import type { Operation } from "./SavingsAccountOperations";

export const operationsMock: Operation[] = [
  { type: "topUp", amount: "+ 1 000,00 USD", date: "12.09.2025, 14:32" },
  { type: "interest", amount: "+ 12,45 USD", date: "10.09.2025, 01:15" },
  { type: "transfer", amount: "- 500,00 USD", date: "05.09.2025, 16:20" },
  { type: "topUp", amount: "+ 2 000,00 USD", date: "28.08.2025, 11:05" },
];
