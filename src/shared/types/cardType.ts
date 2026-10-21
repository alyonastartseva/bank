export type CardBrand = "mastercard" | "visa" | "mir" | (string & {});

export type cardType = {
  id: string;
  number: string;
  holder: string;
  expiryDate: string;
  cvv: string;
  brand: CardBrand;
};
