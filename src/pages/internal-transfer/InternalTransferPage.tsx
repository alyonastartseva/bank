import React from "react";
import { Alert, CircularProgress, Stack } from "@mui/material";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader.tsx";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import {
  useGetMyAccountsQuery,
  useTransferBetweenAccountsMutation,
} from "@/entities/account/api/account-api.ts";
import InternalTransfer from "@/widgets/InternalTransfer/InternalTransfer.tsx";
import FastTransfers from "@/shared/ui/FastTransfers/FastTransfers.tsx";
import MyAccounts from "@/shared/ui/MyAccounts/MyAccounts.tsx";
import { useGetTransactionsQuery } from "@/entities/transaction/api/transaction.api.ts";
import type { AccountTransferRequest } from "@/entities/account/model/types.ts";
import InternalTransactions from "@/shared/ui/InternalTransactions.tsx";
import { useDispatch } from "react-redux";
import { showToast } from "@/entities/slices/toastSlice.ts";
import { ToastTypeEnum } from "@/shared/types/enums.ts";

const InternalTransferPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    data: accounts,
    isError: accountsError,
    isLoading: accountsLoading,
    refetch: accountsRefetch,
  } = useGetMyAccountsQuery();

  const {
    data: transactions,
    isError: transactionsError,
    isLoading: transactionsLoading,
    refetch: transactionsRefetch,
  } = useGetTransactionsQuery({ page: 0, size: 3 });

  const [
    transferBetweenAccounts,
    { isError: transferError, isLoading: transferLoading, isSuccess: transferSuccess },
  ] = useTransferBetweenAccountsMutation();

  const transferCallback = async (obj: AccountTransferRequest) => {
    try {
      await transferBetweenAccounts(obj).unwrap();

      dispatch(
        showToast({
          message: t("a2a.toasts.success"),
          type: ToastTypeEnum.Success,
        })
      );
    } catch (error) {
      console.error(error);

      dispatch(
        showToast({
          message: `${t("a2a.toasts.success")} ${error}`,
          type: ToastTypeEnum.Success,
        })
      );
    } finally {
      accountsRefetch();
      transactionsRefetch();
    }
  };

  return (
    <Stack spacing={2}>
      <ProfileHeader />
      <Stack>
        <Typography
          sx={{
            fontSize: "var(--font-lg)",
            color: "var(--color-text-primary)",
            fontWeight: "700",
          }}
        >
          {t("a2a.title")}
        </Typography>
        <Typography sx={{ fontSize: "var(--font-md)", color: "var(--color-text-muted)" }}>
          {t("a2a.subtitle")}
        </Typography>
      </Stack>
      <Stack direction={"row"} spacing={"26px"}>
        {accountsLoading && <CircularProgress />}
        {accounts && (
          <InternalTransfer
            accounts={accounts.content}
            isSubmitting={transferLoading}
            submitHandler={transferCallback}
          />
        )}

        {accountsError && (
          <Alert severity={"error"}>{t("a2a.fetchErrors.accounts")}</Alert>
        )}

        <Stack spacing={"20px"} sx={{ flexGrow: 1, maxWidth: "40%" }}>
          {accounts && transactions && <FastTransfers />}
          {accountsLoading && <CircularProgress />}
          {accounts && <MyAccounts accounts={accounts.content} />}

          {transactionsLoading && <CircularProgress />}
          {transactions && <InternalTransactions transactions={transactions.content} />}

          {transactionsError && (
            <Alert severity={"error"}>{t("a2a.fetchErrors.transactions")}</Alert>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default InternalTransferPage;
