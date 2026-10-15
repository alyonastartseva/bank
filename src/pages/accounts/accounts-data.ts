import addIcon from "@/shared/icons/Add.svg";
import cardIcon from "@/shared/icons/card.svg";
import loanIcon from "@/shared/icons/loan.svg";
import type { AccountCardData } from "@/shared/types/account";

export const currentAccountItems: AccountCardData[] = [
  {
    id: "current-usd",
    titleKey: "accountsPage.items.currentAccount",
    number: "•••• 5832",
    amount: "1 230,00",
    currency: "USD",
    color: "blue",
    icon: cardIcon,
  },
  {
    id: "current-rub",
    titleKey: "accountsPage.items.currentAccount",
    number: "•••• 2098",
    amount: "56 430,00",
    currency: "RUB",
    color: "purple",
    icon: cardIcon,
  },
  {
    id: "current-eur",
    titleKey: "accountsPage.items.currencyAccount",
    number: "•••• 7431",
    amount: "4 320,00",
    currency: "EUR",
    color: "green",
    icon: cardIcon,
  },
];

export const depositItems: AccountCardData[] = [
  {
    id: "reliable-deposit",
    titleKey: "accountsPage.items.reliableDeposit",
    number: "•••• 1024",
    amount: "100 000,00",
    currency: "RUB",
    color: "purple",
    icon: loanIcon,
    rate: "7,5%",
    rateLabelKey: "accountsPage.items.annualRate",
  },
];

export const savingsItems: AccountCardData[] = [
  {
    id: "savings-account",
    titleKey: "accountsPage.items.savingsAccount",
    number: "•••• 3091",
    amount: "25 640,00",
    currency: "RUB",
    color: "blue",
    icon: addIcon,
    rate: "3,5%",
    rateLabelKey: "accountsPage.items.annualRate",
  },
];

export const creditItems: AccountCardData[] = [
  {
    id: "consumer-credit",
    titleKey: "accountsPage.items.consumerCredit",
    number: "•••• 6120",
    amount: "250 000,00",
    currency: "RUB",
    color: "gray",
    icon: loanIcon,
    payment: "12 450,00 ₽",
    paymentDateKey: "accountsPage.items.paymentDate",
  },
];

export { cardIcon };
