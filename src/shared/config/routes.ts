export enum AppRoutes {
  // Публичные (без layout)
  ONBOARDING = "/",
  SIGN_IN = "/sign-in",
  SIGN_UP = "/sign-up",

  // Приватные  (Header + Navigation)
  HOME = "/home",
  STATISTICS = "/statistics",
  MY_CARDS = "/my-cards",
  ACCOUNTS = "/accounts",
  SETTINGS = "/settings",
  TRANSACTION_HISTORY = "/transaction-history",
  TOP_UP = "/topup",
  CARD = "/card/:cardId",
  TRANSACTION_DETAILS = "/transaction-history/:id",
  OPEN_CURRENT_ACCOUNT = "/open-current-account",
  INTERNAL_TRANSFER = "/internal-transfer",
  OPEN_ACCOUNT = "/open-account",
  PASSPORT_DATA = "/passport-data",
  SAVING_ACCOUNT_TERMS = "/saving-account-terms",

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
  PHONE_TRANSFER = "/phone-transfer",
  INFO_CARD = "/info-card",
  LOAN_APPLICATION = "/loan",
  ACCOUNT_OPENING_SUCCESS = "/open-account/success",
}
