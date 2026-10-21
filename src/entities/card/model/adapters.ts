import type { cardType } from "@/shared/types/cardType";
import type { IssueCardResponse } from "./types";

export const mapCardToUi = (card: IssueCardResponse): cardType => {
  const month = String(card.expiryMonth).padStart(2, "0");
  const year = String(card.expiryYear).slice(-2);

  return {
    id: card.cardId,
    number: card.pan || card.maskedPan || `**** **** **** ${card.last4}`,
    holder: card.holderName,
    expiryDate: `${month}/${year}`,
    cvv: card.cvv || "***",
    brand: card.paymentSystem.toLowerCase(),
  };
};
