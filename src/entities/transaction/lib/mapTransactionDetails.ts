import moneyTransfer from "@/shared/icons/moneyTransfer.svg";

import type {
  TransactionDetailsResponse,
  TransactionResponse,
} from "../model/transaction.types";
import type { TransactionDetailsViewModel } from "../model/transactionViewModel";

type TransactionDetailsDto = TransactionResponse &
  Partial<Pick<TransactionDetailsResponse, "icon" | "name" | "category" | "type">>;

export const mapTransactionDetails = (
  dto: TransactionResponse
): TransactionDetailsViewModel => {
  const details = dto as TransactionDetailsDto;

  return {
    id: dto.id,
    icon: details.icon ?? moneyTransfer,
    name: details.name || dto.description,
    category: details.category || "Transaction",
    amount: dto.amount,
    currency: dto.currency,
    status: dto.status,
    createdAt: dto.createdAt,
    sourceAccountId: dto.sourceAccountId,
    description: dto.description,
    direction: details.type,
  };
};
