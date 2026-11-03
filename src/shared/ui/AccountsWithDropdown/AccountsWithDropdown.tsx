import { ClickAwayListener, Collapse, List } from "@mui/material";
import React from "react";
import type { Account } from "@/entities/account/model/types.ts";
import TransferAccountItem from "@/shared/ui/TransferAccountItem/TransferAccountItem.tsx";
import { useTranslation } from "react-i18next";

interface IAccountsWithDropdownProps {
  activeAccount: Account;
  accountList: Account[];
  handler: (value: string) => void;
}

const AccountsWithDropdown = ({
  activeAccount,
  accountList,
  handler,
}: IAccountsWithDropdownProps) => {
  const [open, setOpen] = React.useState<boolean>(false);

  const { t } = useTranslation();

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <List sx={{ position: "relative", p: 0 }}>
        <TransferAccountItem
          onClick={() => setOpen((prev) => !prev)}
          header={t("a2a.currentAccount")}
          accountNumber={activeAccount.externalId}
          accountBalance={activeAccount.balance}
          accountCurrency={activeAccount.currency}
          expand={open}
          showExpand
          withBorder
        />
        <Collapse
          sx={{
            position: "absolute",
            right: "0",
            left: "0",
            zIndex: 9,
          }}
          in={open}
        >
          <List
            sx={{
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              backgroundColor: "var(--color-item-bg)",
              p: 0,
            }}
          >
            {accountList.map((item) => (
              <TransferAccountItem
                key={item.externalId}
                onClick={() => {
                  setOpen((prev) => !prev);
                  handler(item.externalId);
                }}
                header={t("a2a.account")}
                accountNumber={item.externalId}
                accountBalance={item.balance}
                accountCurrency={item.currency}
              />
            ))}
          </List>
        </Collapse>
      </List>
    </ClickAwayListener>
  );
};

export default AccountsWithDropdown;
