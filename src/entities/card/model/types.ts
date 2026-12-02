import type { PaginatedResponse } from "@/entities/account/model/types";

export type CardStatus = "ACTIVE" | "BLOCKED" | "EXPIRED" | "CLOSED";
export type CardType = "DEBIT" | "CREDIT";
export type PaymentSystem = "VISA" | "MASTERCARD" | "MIR" | string;

export interface CardResponse {
  cardId: string;
  accountId: string;
  maskedPan: string;
  last4: string;
  holderName: string;
  expiryMonth: number;
  expiryYear: number;
  status: CardStatus;
  type: CardType;
  paymentSystem: PaymentSystem;
  createdAt: string;
  cvv?: string;
}

export type Card = CardResponse;

export interface IssueCardResponse extends CardResponse {
  pan?: string;
  cvv?: string;
  sensitiveDataShownOnce?: boolean;
}

export interface IssueCardRequest {
  accountId: string;
  holderName: string;
}

export type PageCardResponse = PaginatedResponse<CardResponse>;

export interface GetMyCardsQueryParams {
  page?: number;
  size?: number;
  sort?: string[];
  status?: CardStatus;
  accountId?: string;
}

export interface CloseCardResponse {
  cardId: string;
  status: CardStatus;
  updatedAt: string;
}
