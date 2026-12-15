import logoutIcon from "@/shared/icons/out.svg";
import searchIcon from "@/shared/icons/loupe.svg";
import bellIcon from "@/shared/icons/bell.svg";
import editUserIcon from "@/shared/icons/editUser.svg";
import historyIcon from "@/shared/icons/history.svg";
import closeIcon from "@/shared/icons/close.svg";

export type HeaderConfig = {
  titleKey: string;
  rightIcon?: string | null;
  rightAction?: () => void;
};

export const headerConfig: Record<string, HeaderConfig> = {
  "/home": {
    titleKey: "home.title",
    rightIcon: searchIcon,
  },
  "/statistics": {
    titleKey: "statistics.title",
    rightIcon: bellIcon,
  },
  "/my-cards": {
    titleKey: "myCards.title",
  },
  "/card/:cardId": {
    titleKey: "infoCard.title",
  },
  "/card/:cardId/card-management": {
    titleKey: "cardSettings.cardManagement.primary",
  },
  "/settings": {
    titleKey: "settings.title",
    rightIcon: logoutIcon,
  },
  "/transaction-history": {
    titleKey: "transactionHistory.title",
    rightIcon: historyIcon,
  },
  "/transaction-history/:id": {
    titleKey: "transactionDetails.pageTitle",
  },
  "/profile": {
    titleKey: "profile.title",
    rightIcon: editUserIcon,
  },
  "/edit-profile": {
    titleKey: "editProfile.title",
  },
  "/add-new-card": {
    titleKey: "addNewCard.title",
  },
  "/all-cards": {
    titleKey: "all-cards.title",
  },
  "/search": {
    titleKey: "search.title",
    rightIcon: closeIcon,
  },
  "/send-money": {
    titleKey: "sendMoney.title",
  },
  "/transfer-between-accounts": {
    titleKey: "transferBetweenAccounts.title",
  },
  "/language": {
    titleKey: "language.title",
  },
  "/request-money": {
    titleKey: "requestMoney.title",
  },
  "/change-password": {
    titleKey: "changePassword.title",
  },
  "/terms": {
    titleKey: "terms.title",
  },
  "/accounts-management": {
    titleKey: "accountsManagement.title",
  },
  "/card-transfer": {
    titleKey: "cardTransfer.title",
  },
  "/bank-transfer": {
    titleKey: "bankTransfer.title",
  },
  "/phone-transfer": {
    titleKey: "phoneTransfer.title",
  },
  "/notifications": {
    titleKey: "notifications.title",
  },
  "/topup": {
    titleKey: "topUp.title",
  },
};
