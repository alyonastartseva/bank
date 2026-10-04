import React from "react";
import { Badge, ListItemButton, Stack } from "@mui/material";
import {
  AccountBalanceWalletOutlined,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import Typography from "@mui/material/Typography";

interface ITransferAccountItemProps {
  onClick?: () => void;
  header: string;
  accountNumber: string;
  accountBalance: number;
  accountCurrency: string;
  expand?: boolean;
  showExpand?: boolean;
  withBorder?: boolean;
}

const TransferAccountItem = ({
  onClick,
  header,
  accountNumber,
  accountCurrency,
  accountBalance,
  expand,
  showExpand,
  withBorder,
}: ITransferAccountItemProps) => {
  return (
    <ListItemButton
      sx={{
        p: "var(--radius-sm)",
        borderRadius: "var(--radius-sm)",
        border: withBorder ? "1px solid var(--color-border)" : "none",
        backgroundColor: "var(--color-item-bg)",
        alignItems: "center",
        gap: "14px",
        flexDirection: "row",
        position: "relative",
      }}
      onClick={onClick}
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
        <Typography sx={{ fontSize: "var(--font-sm)" }}>{header}</Typography>
        <Typography sx={{ fontSize: "var(--font-xs)", color: "var(--color-text-muted)" }}>
          **** {accountNumber.slice(-4)}
        </Typography>
        <Typography sx={{ fontSize: "var(--font-md)" }}>
          {accountBalance.toFixed(2)} {accountCurrency}
        </Typography>
      </Stack>
      {showExpand &&
        (expand ? (
          <ExpandLess sx={{ marginLeft: "auto" }} />
        ) : (
          <ExpandMore sx={{ marginLeft: "auto" }} />
        ))}
    </ListItemButton>
  );
};

export default TransferAccountItem;
