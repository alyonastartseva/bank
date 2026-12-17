export const DIGITS_COUNT = 16;

export const createEmptyDigits = (): string[] => Array(DIGITS_COUNT).fill("");

export const extractDigits = (text: string): string => text.replace(/\D/g, "");

export const getDigitsPreview = (digits: string): string[] =>
  digits.slice(0, DIGITS_COUNT).split("");
