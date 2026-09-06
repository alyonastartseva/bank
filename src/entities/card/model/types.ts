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

export interface MineCards {
  content: Card[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      unsorted: boolean;
      sorted: boolean;
      empty: boolean;
    };
    offset: number;
    unpaged: boolean;
    paged: boolean;
  };
  totalPages: number;
  totalElements: number;
  last: boolean;
  numberOfElements: number;
  first: boolean;
  size: number;
  number: number;
  sort: {
    unsorted: boolean;
    sorted: boolean;
    empty: boolean;
  };
  empty: boolean;
}
