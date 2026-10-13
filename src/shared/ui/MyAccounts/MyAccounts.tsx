import React from "react";
import type { Account } from "@/entities/account/model/types.ts";
import { Box, Button, List, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import { ArrowForward } from "@mui/icons-material";
import TransferAccountItem from "@/shared/ui/TransferAccountItem/TransferAccountItem.tsx";
import { useTranslation } from "react-i18next";

interface IMyAccountsProps {
  accounts: Account[];
}

const MyAccounts = ({ accounts }: IMyAccountsProps) => {
  const { t } = useTranslation();

  return (
    <Stack
      sx={{
        p: "16px",
        border: "1px solid var(--color-border)",
        backgroundColor: "var(--color-bg)",
        borderRadius: "var(--radius-sm)",
        gap: "16px",
      }}
    >
      <Box
        sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography
          sx={{ fontSize: "var(--font-md)", color: "var(--color-text-primary)" }}
        >
          {t("a2a.myAccounts")}
        </Typography>
        <Button endIcon={<ArrowForward />}>{t("a2a.allAccounts")}</Button>
      </Box>
      <List sx={{ display: "flex", gap: "10px", flexDirection: "column" }}>
        {accounts.slice(0, 2).map((account) => (
          <TransferAccountItem
            key={account.externalId}
            header={t("a2a.account")}
            accountCurrency={account.currency}
            accountBalance={account.balance}
            accountNumber={account.externalId}
          />
        ))}
      </List>
    </Stack>
  );
};

export default MyAccounts;
