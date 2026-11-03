import { Stack } from "@mui/system";
import React from "react";
import AccountsWithDropdown from "@/shared/ui/AccountsWithDropdown/AccountsWithDropdown.tsx";
import type { Account, AccountTransferRequest } from "@/entities/account/model/types.ts";
import InternalTransferStage from "@/shared/ui/InternalTransferStage/InternalTransferStage.tsx";
import { Button, OutlinedInput } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import Typography from "@mui/material/Typography";
import { ArrowForward } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

interface IInternalTransferProps {
  accounts: Account[];
  isSubmitting: boolean;
  submitHandler: (obj: AccountTransferRequest) => void;
}

const InternalTransfer = ({
  accounts,
  submitHandler,
  isSubmitting,
}: IInternalTransferProps) => {
  const { t } = useTranslation();

  const [transferData, setTransferData] = React.useState<AccountTransferRequest>({
    sourceAccountId: accounts[0].externalId,
    targetAccountId: accounts[1].externalId,
    amount: 0,
    currency: accounts[0].currency,
    idempotencyKey: crypto.randomUUID(),
    message: "",
  });

  const [rawAmountInput, setRawAmountInput] = React.useState<string>("");

  const createHandler = <K extends keyof AccountTransferRequest>(fieldName: K) => {
    return (value: AccountTransferRequest[K]) => {
      setTransferData((prev) => ({
        ...prev,
        [fieldName]: value,
        idempotencyKey: crypto.randomUUID(),
      }));
    };
  };

  const sourceAccount = accounts.find(
    (item) => item.externalId === transferData.sourceAccountId
  )!;

  const targetAccount = accounts.find(
    (item) => item.externalId === transferData.targetAccountId
  )!;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(",", ".");

    if (!/^\d*\.?\d{0,2}$/.test(raw)) return;

    setRawAmountInput(raw);
    createHandler("amount")(raw === "" || raw === "." ? 0 : Number(raw));
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    createHandler("message")(e.target.value);
  };

  const isValid = transferData.amount > 0 && transferData.amount <= sourceAccount.balance;

  return (
    <Stack
      sx={{
        p: "var(--radius-sm)",
        border: "1px solid var(--color-border)",
        backgroundColor: "var(--color-bg)",
        borderRadius: "var(--radius-sm)",
        flexGrow: 1,
        gap: "34px",
      }}
    >
      <InternalTransferStage stage={1} stageTitle={t("a2a.internalTransfer.from")}>
        <AccountsWithDropdown
          accountList={accounts.filter(
            (item) => item.externalId !== targetAccount?.externalId
          )}
          handler={createHandler("sourceAccountId")}
          activeAccount={sourceAccount!}
        />
      </InternalTransferStage>

      <InternalTransferStage stage={2} stageTitle={t("a2a.internalTransfer.to")}>
        <AccountsWithDropdown
          accountList={accounts.filter(
            (item) => item.externalId !== sourceAccount?.externalId
          )}
          handler={createHandler("targetAccountId")}
          activeAccount={targetAccount!}
        />
      </InternalTransferStage>

      <InternalTransferStage stage={3} stageTitle={t("a2a.internalTransfer.amount")}>
        <Stack>
          <OutlinedInput
            value={rawAmountInput}
            placeholder="0.00"
            inputProps={{ inputMode: "decimal" }}
            onChange={handleAmountChange}
            error={transferData.amount > sourceAccount.balance}
            sx={{
              color: "var(--color-text-primary)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
            }}
            endAdornment={
              <InputAdornment position="end">
                <span style={{ color: "var(--color-text-secondary)" }}>
                  {transferData.currency}
                </span>
              </InputAdornment>
            }
          />
          <Typography
            sx={{ fontSize: "var(--font-sm)", color: "var(--color-text-secondary)" }}
          >
            {t("a2a.available")}: {sourceAccount?.balance.toFixed(2)}{" "}
            {sourceAccount?.currency}
          </Typography>
        </Stack>
      </InternalTransferStage>

      <InternalTransferStage
        stage={4}
        stageTitle={t("a2a.internalTransfer.message")}
        stageSubtitle={t("a2a.internalTransfer.messageSub")}
      >
        <Stack>
          <OutlinedInput
            value={transferData.message}
            placeholder={t("a2a.internalTransfer.messagePlaceholder")}
            onChange={handleMessageChange}
            sx={{
              color: "var(--color-text-primary)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
            }}
          />
        </Stack>
      </InternalTransferStage>

      <Button
        sx={{ p: "20px", borderRadius: "var(--radius-sm)", fontSize: "var(--font-sm)" }}
        variant={"contained"}
        endIcon={<ArrowForward />}
        onClick={() => {
          submitHandler(transferData);
          setRawAmountInput("");
        }}
        disabled={!isValid || isSubmitting}
      >
        {!isSubmitting ? t("a2a.transactionSubmit") : t("a2a.transactionSubmitting")}
      </Button>
    </Stack>
  );
};

export default InternalTransfer;
