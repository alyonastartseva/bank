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
}

export interface IssueCardResponse extends CardResponse {
  pan?: string;
  cvv?: string;
  sensitiveDataShownOnce?: boolean;
}

export interface IssueCardRequest {
  accountId: string;
  holderName: string;
}

export interface PageCardResponse {
  content: CardResponse[];
  totalPages: number;
  totalElements: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  size: number;
  number: number;
  empty: boolean;
}

export interface GetMyCardsQueryParams {
  page?: number;
  size?: number;
  sort?: string[];
  status?: CardStatus;
  accountId?: string;
}
