import {
  AccountBalanceOutlined,
  CreditCardOutlined,
  InfoOutlined,
  LockOutlined,
  PhoneIphoneOutlined,
  SavingsOutlined,
  SwapHoriz,
} from "@mui/icons-material";
import type { ComponentType } from "react";

export type TopUpMethod = "card" | "account" | "sbp" | "cash";

export const topUpMethods: Array<{
  id: TopUpMethod;
  icon: ComponentType;
}> = [
  { id: "card", icon: AccountBalanceOutlined },
  { id: "account", icon: SwapHoriz },
  { id: "sbp", icon: PhoneIphoneOutlined },
  { id: "cash", icon: CreditCardOutlined },
];

export const topUpInfoCards = [
  {
    icon: LockOutlined,
    title: "savingsTopUp.info.secure.title",
    text: "savingsTopUp.info.secure.text",
  },
  {
    icon: InfoOutlined,
    title: "savingsTopUp.info.fast.title",
    text: "savingsTopUp.info.fast.text",
  },
];

export const topUpAccountIcon = SavingsOutlined;
export const topUpSourceIcon = AccountBalanceOutlined;
