export enum AppRoutes {
  // Публичные (без layout)
  ONBOARDING = "/",
  SIGN_IN = "/sign-in",
  SIGN_UP = "/sign-up",

  // Приватные  (Header + Navigation)
  HOME = "/home",
  STATISTICS = "/statistics",
  MY_CARDS = "/my-cards",
  SETTINGS = "/settings",
  TRANSACTION_HISTORY = "/transaction-history",
  TOP_UP = "/topup",
  CARD = "/card/:cardId",
  TRANSACTION_DETAILS = "/transaction-history/:id",
  OPEN_ACCOUNT = "/open-account",

  OPEN_CURRENT_ACCOUNT = "/open-current-account",

  // Приватные (только Header)
  PROFILE = "/profile",
  EDIT_PROFILE = "/edit-profile",
  ADD_NEW_CARD = "/add-new-card",
  ALL_CARDS = "/all-cards",
  SEARCH = "/search",
  SEND_MONEY = "/send-money",
  TRANSFER_BETWEEN_ACCOUNTS = "/transfer-between-accounts",
  REQUEST_MONEY = "/request-money",
  LANGUAGE = "/language",
  CHANGE_PASSWORD = "/change-password",
  TERMS = "/terms",
  NOTIFICATIONS = "/notifications",

  ACCOUNTS_MANAGEMENT = "/accounts-management",
  CARD_TRANSFER = "/card-transfer",
  BANK_TRANSFER = "/bank-transfer",
}
