import type { PaginatedResponse } from "@/entities/account/model/types.ts";

export interface Card {
  accountId: string;
  maskedPan: string;
  last4: string;
  holderName: string;
  expiryMonth: number;
  expiryYear: number;
  status: string;
  type: string;
  paymentSystem: string;
  createdAt: string;
  pan: string;
  cvv: string;
  cardId: string;
  sensitiveDataShownOnce: boolean;
}

export type MineCards = PaginatedResponse<Card>;
