import {
  createBrowserRouter,
  RouterProvider as RouterProviderRRD,
} from "react-router-dom";

import { AppRoutes } from "@/shared/config/routes.ts";
import { ProtectedRoute } from "./ProtectedRoute";
import { MainLayout } from "@/widgets/main-layout/ui/MainLayout";
import { PageLayout } from "@/widgets/page-layout/ui/PageLayout";

// Импорты всех страниц
import { RootRedirect } from "./RootRedirect";
import SignInPage from "@/pages/sign-in/SignInPage";
import SignUpPage from "@/pages/sign-up/SignUpPage";
import HomePage from "@/pages/home/HomePage";
import StatisticsPage from "@/pages/statistics/StatisticsPage";
import MyCardsPage from "@/pages/my-cards/MyCardsPage";
import SettingsPage from "@/pages/settings/SettingsPage";
import TransactionHistoryPage from "@/pages/transaction-history/TransactionHistoryPage";
import ProfilePage from "@/pages/profile/ui/ProfilePage";
import EditProfilePage from "@/pages/edit-profile/ui/EditProfilePage";
import AddNewCardPage from "@/pages/add-new-card/AddNewCardPage";
import SearchPage from "@/pages/search/SearchPage";
import SendMoneyPage from "@/pages/send-money/SendMoneyPage";
import TransferBetweenAccountsPage from "@/pages/transfer-between-accounts/TransferBetweenAccountsPage";
import RequestMoneyPage from "@/pages/request-money/RequestMoneyPage";
import LanguagePage from "@/pages/language/LanguagePage";
import ChangePasswordPage from "@/pages/change-password/ChangePasswordPage";
import TermsPage from "@/pages/terms/ui/TermsPage.tsx";
import TopUpPage from "@/pages/top-up/TopUpPage";
import SavingsAccountTopUpPage from "@/pages/savings-account-top-up/SavingsAccountTopUpPage";

import TransactionDetails from "@/pages/transactionDetails/ui/TransactionDetails";
import AccountsManagementPage from "@/pages/accounts-management/AccountsManagementPage";
import AccountsPage from "@/pages/accounts";
import CardTransferPage from "@/pages/card-transfer";
import BankTransferPage from "@/pages/bank-transfer";
import PhoneTransferPage from "@/pages/phone-transfer";
import NotificationsPage from "@/pages/notifications/NotificationsPage";
import OpenCurrentAccountPage from "@/pages/open-current-account/OpenCurrentAccountPage";
import LoanApplicationPage from "@/pages/loan-application";
import OpenAccountPage from "@/pages/open-account/OpenAccountPage";
import PassportDataPage from "@/pages/passportData/PassportDataPage";
import AccountOpeningSuccessPage from "@/pages/account-opening-success/AccountOpeningSuccessPage";
import CardPage from "@/pages/card/CardPage.tsx";
import CardDetailsPage from "@/pages/card/CardDetailsPage.tsx";
import CardManagementPage from "@/pages/card-management/CardManagementPage.tsx";
import InternalTransferPage from "@/pages/internal-transfer/InternalTransferPage.tsx";
import SavingAccountInterestPage from "@/pages/savings-account-interest";
import TermsSavingsPage from "@/pages/terms-savings-account/ui/TermsSavingsPage";
import SavingsAccountPage from "@/pages/savings-account/SavingsAccountPage";

const router = createBrowserRouter([
  // ========== ПУБЛИЧНЫЕ РОУТЫ (без layout) ==========
  {
    path: AppRoutes.ONBOARDING,
    element: <RootRedirect />,
  },
  {
    path: AppRoutes.SIGN_IN,
    element: <SignInPage />,
  },
  {
    path: AppRoutes.SIGN_UP,
    element: <SignUpPage />,
  },

  // ========== ПРИВАТНЫЕ РОУТЫ ==========

  //  Header + Navigation
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: AppRoutes.HOME, element: <HomePage /> },
      { path: AppRoutes.STATISTICS, element: <StatisticsPage /> },
      { path: AppRoutes.MY_CARDS, element: <MyCardsPage /> },
      {
        path: AppRoutes.TOP_UP_SAVINGS_ACCOUNT,
        element: <SavingsAccountTopUpPage />,
      },
      { path: AppRoutes.ACCOUNTS, element: <AccountsPage /> },
      { path: AppRoutes.SETTINGS, element: <SettingsPage /> },
      { path: AppRoutes.OPEN_CURRENT_ACCOUNT, element: <OpenCurrentAccountPage /> },
      { path: AppRoutes.INTERNAL_TRANSFER, element: <InternalTransferPage /> },
      { path: AppRoutes.OPEN_ACCOUNT, element: <OpenAccountPage /> },
      { path: AppRoutes.ACCOUNT_OPENING_SUCCESS, element: <AccountOpeningSuccessPage /> },
      { path: AppRoutes.SAVING_ACCOUNT_INTEREST, element: <SavingAccountInterestPage /> },
      {
        path: AppRoutes.CARD,
        element: <CardPage />,
        children: [
          { index: true, element: <CardDetailsPage /> },
          { path: "card-management", element: <CardManagementPage /> },
        ],
      },
    ],
  },

  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: AppRoutes.OPEN_ACCOUNT, element: <OpenAccountPage /> },
      { path: AppRoutes.PASSPORT_DATA, element: <PassportDataPage /> },
    ],
  },

  // Navigation on desktop without bottom navigation on mobile
  {
    element: (
      <ProtectedRoute>
        <MainLayout hideNavOnMobile />
      </ProtectedRoute>
    ),
    children: [
      { path: AppRoutes.LOAN_APPLICATION, element: <LoanApplicationPage /> },
      { path: AppRoutes.TRANSACTION_DETAILS, element: <TransactionDetails /> },
      { path: AppRoutes.SAVING_ACCOUNT_TERMS, element: <TermsSavingsPage /> },
      { path: AppRoutes.SAVINGS_ACCOUNT, element: <SavingsAccountPage /> },
    ],
  },

  //  только Header
  {
    element: (
      <ProtectedRoute>
        <PageLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: AppRoutes.TRANSACTION_HISTORY,
        element: <TransactionHistoryPage />,
      },
      { path: AppRoutes.TRANSACTION_DETAILS, element: <TransactionDetails /> },
      { path: AppRoutes.EDIT_PROFILE, element: <EditProfilePage /> },
      { path: AppRoutes.PROFILE, element: <ProfilePage /> },
      { path: AppRoutes.ADD_NEW_CARD, element: <AddNewCardPage /> },
      { path: AppRoutes.SEARCH, element: <SearchPage /> },
      { path: AppRoutes.SEND_MONEY, element: <SendMoneyPage /> },
      { path: AppRoutes.REQUEST_MONEY, element: <RequestMoneyPage /> },
      { path: AppRoutes.TOP_UP, element: <TopUpPage /> },
      {
        path: AppRoutes.TRANSFER_BETWEEN_ACCOUNTS,
        element: <TransferBetweenAccountsPage />,
      },
      { path: AppRoutes.CARD_TRANSFER, element: <CardTransferPage /> },
      { path: AppRoutes.BANK_TRANSFER, element: <BankTransferPage /> },
      { path: AppRoutes.PHONE_TRANSFER, element: <PhoneTransferPage /> },
      { path: AppRoutes.LANGUAGE, element: <LanguagePage /> },
      { path: AppRoutes.CHANGE_PASSWORD, element: <ChangePasswordPage /> },
      { path: AppRoutes.TERMS, element: <TermsPage /> },
      { path: AppRoutes.NOTIFICATIONS, element: <NotificationsPage /> },

      { path: AppRoutes.ACCOUNTS_MANAGEMENT, element: <AccountsManagementPage /> },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProviderRRD router={router} />;
};
