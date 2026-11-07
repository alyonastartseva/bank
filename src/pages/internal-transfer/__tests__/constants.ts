import type { TransactionResponse } from "@/entities/transaction/model/transaction.types";

export const mockAccounts = {
  content: [
    {
      id: "1",
      accountId: 101,
      externalId: "ACC-4111",
      accountNumber: "4111",
      userId: 1,
      initialBalance: 5000,
      balance: 5000,
      currency: "RUB",
      status: "active" as const,
      createdAt: "",
    },
    {
      id: "2",
      accountId: 102,
      externalId: "ACC-5222",
      accountNumber: "5222",
      userId: 1,
      initialBalance: 100,
      balance: 100,
      currency: "RUB",
      status: "active" as const,
      createdAt: "",
    },
  ],
  totalPages: 1,
  totalElements: 2,
  size: 20,
  number: 0,
};

export const mockTransactions = {
  content: [
    {
      id: "t-1",
      sourceAccountId: "ACC-4111",
      targetAccountId: "ACC-5222",
      amount: 150,
      currency: "RUB",
      status: "COMPLETED" as unknown as TransactionResponse["status"],
      createdAt: "2026-10-10T12:00:00Z",
      description: "Test",
    },
  ],
  page: 0,
  size: 3,
  totalElements: 1,
  totalPages: 1,
  first: true,
  last: true,
  empty: false,
};

export const mockEmptyTransactions = {
  content: [],
  page: 0,
  size: 3,
  totalElements: 0,
  totalPages: 0,
  first: true,
  last: true,
  empty: true,
};
