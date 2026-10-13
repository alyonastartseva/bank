import React from "react";
import { Badge, Box, Button, List, ListItem, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import { AccountBalanceWalletOutlined, ArrowForward } from "@mui/icons-material";
import type { TransactionResponse } from "@/entities/transaction/model/transaction.types.ts";
import { useTranslation } from "react-i18next";

interface IInternalTransactionsProps {
  transactions: TransactionResponse[];
}

const InternalTransactions = ({ transactions }: IInternalTransactionsProps) => {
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
          {t("a2a.lastTransactions")}
        </Typography>
        <Button endIcon={<ArrowForward />}>{t("a2a.all")}</Button>
      </Box>
      <List sx={{ display: "flex", gap: "10px", flexDirection: "column" }}>
        {transactions.map((transaction: TransactionResponse) => (
          <ListItem
            key={transaction.id}
            sx={{
              p: "var(--radius-sm)",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-item-bg)",
              alignItems: "center",
              gap: "14px",
              flexDirection: "row",
              position: "relative",
            }}
          >
            <Badge
              sx={{
                width: "54px",
                height: "54px",
                backgroundColor: "var(--color-paper-bg)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AccountBalanceWalletOutlined sx={{ width: "25px" }} />
            </Badge>
            <Stack sx={{ gap: "4px" }}>
              <Typography sx={{ fontSize: "var(--font-sm)" }}>
                {t("a2a.onAccount")}
              </Typography>
              <Typography
                sx={{ fontSize: "var(--font-sm)", color: "var(--color-text-muted)" }}
              >
                **** {transaction.targetAccountId.slice(-4)}
              </Typography>
            </Stack>
            <Stack sx={{ gap: "4px", marginLeft: "auto", textAlign: "right" }}>
              <Typography sx={{ fontSize: "var(--font-sm)" }}>
                {transaction.amount.toFixed(2)} {transaction.currency}
              </Typography>
              <Typography
                sx={{ fontSize: "var(--font-xs)", color: "var(--color-text-muted)" }}
              >
                {new Date(transaction.createdAt).toLocaleString(undefined, {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Stack>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
};

export default InternalTransactions;
