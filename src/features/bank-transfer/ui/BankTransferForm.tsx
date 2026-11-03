import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import styles from "./BankTransferForm.module.css";
import type { CurrencyCode } from "@/entities/currency";
import { parseAmount } from "@/shared/ui/Input/masks";
import { TransferCardSelector } from "@/shared/ui/TransferCardSelector";
import { transferCards, type TransferCard } from "@/shared/constants/transferCards";
import { TransferOptionRow } from "@/shared/ui/TransferOptionRow";
import { TransferRecipientReceives } from "@/shared/ui/TransferRecipientReceives";
import { CurrencySelectModal } from "@/features/select-currency";
import { TransferAmountField } from "@/shared/ui/TransferAmountField";
import { useDebitMutation } from "@/entities/account/api/account-api";

const iconSx = { fill: "var(--color-text-secondary)", width: 24 };

export const BankTransferForm = () => {
  const { t } = useTranslation();
  const [bankTransfer, { isLoading }] = useDebitMutation();
  const [transferError, setTransferError] = useState<string>("");
  const [selectedCard, setSelectedCard] = useState<TransferCard>(transferCards[0]);
  const [amount, setAmount] = useState("36.00");
  const [isModal, setIsModal] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  const [bankCountry, setBankCountry] = useState("США");
  const [recipient, setRecipient] = useState("John Smith");
  const [accountNumber, setAccountNumber] = useState("US12 3456 7890 1234 5678 9012");
  const [bank, setBank] = useState("JPMorgan Chase Bank, N.A.");
  const [swift, setSwift] = useState("CHASUS33XXX");

  const recipientAmount = useMemo(
    () =>
      Math.max(0, (parseFloat(amount) || 0) - 5)
        .toFixed(2)
        .replace(".", ","),
    [amount]
  );

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseAmount(e.target.value);
    setAmount(parsed);
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const idempotencyKey = crypto.randomUUID();
      await bankTransfer({
        sourceAccountId: selectedCard.id,
        targetAccountId: accountNumber,
        amount: Number(amount),
        currency: "USD",
        idempotencyKey,
      }).unwrap();

      setTransferError("");
      setAccountNumber("");
      setAmount("");
      setBank("");
      setBankCountry("");
      setRecipient("");
      setSwift("");
    } catch {
      setTransferError(t(`bankTransfer.transferError`));
    }
  };
  const handleAddCurrency = (currency: CurrencyCode) => {
    setCurrency(currency);
    setIsModal(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.contentWrapper}>
        {/* Спишется с */}
        <TransferCardSelector
          cards={transferCards}
          selectedCard={selectedCard}
          onSelect={setSelectedCard}
          label={t("bankTransfer.fromCard")}
          variant="compact"
        />

        {/* Введите сумму */}
        <TransferAmountField
          label={t("bankTransfer.enterAmount")}
          changeCurrencyLabel={t("bankTransfer.changeCurrency")}
          currency={currency}
          amount={amount}
          onChangeCurrency={() => setIsModal(true)}
          onAmountChange={handleAmountChange}
        />

        {isModal && (
          <CurrencySelectModal
            open={isModal}
            onClose={() => setIsModal(false)}
            onConfirm={handleAddCurrency}
            selectedCode={currency}
          />
        )}

        {/* Реквизиты получателя */}
        <Box className={styles.cardBlock}>
          <div className={styles.detailsHeader}>
            <span className={styles.blockLabel}>
              {t("bankTransfer.recipientDetails")}
            </span>
            <span className={styles.saveDetailsLink}>
              {t("bankTransfer.saveDetails")}
            </span>
          </div>
          <div className={styles.detailsList}>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t("bankTransfer.bankCountry")}</span>
              <input
                type="text"
                className={styles.detailInput}
                value={bankCountry}
                onChange={(e) => setBankCountry(e.target.value)}
              />
            </div>
            <div className={styles.divider} />
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t("bankTransfer.recipient")}</span>
              <input
                type="text"
                className={styles.detailInput}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>
            <div className={styles.divider} />
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>
                {t("bankTransfer.accountNumber")}
              </span>
              <input
                type="text"
                className={styles.detailInput}
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
              />
            </div>
            <div className={styles.divider} />
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t("bankTransfer.bank")}</span>
              <input
                type="text"
                className={styles.detailInput}
                value={bank}
                onChange={(e) => setBank(e.target.value)}
              />
            </div>
            <div className={styles.divider} />
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t("bankTransfer.swift")}</span>
              <input
                type="text"
                className={styles.detailInput}
                value={swift}
                onChange={(e) => setSwift(e.target.value)}
              />
            </div>
            <div className={styles.divider} />
          </div>
        </Box>

        {/* комиссия */}
        <TransferOptionRow
          icon={<PercentOutlinedIcon sx={iconSx} />}
          title={t("bankTransfer.commission")}
          value="5,00 USD"
          valueTone="muted"
          trailing={
            <KeyboardArrowDownIcon
              sx={{ fill: "var(--color-text-secondary)", fontSize: 24 }}
            />
          }
        />

        {/* Получатель получит */}
        <TransferRecipientReceives
          title={t("bankTransfer.recipientReceives")}
          currency={currency}
          amount={recipientAmount}
          note={t("bankTransfer.withCommission")}
        />

        {/* Срок зачисления */}
        <TransferOptionRow
          icon={<ScheduleOutlinedIcon sx={iconSx} />}
          title={t("bankTransfer.term")}
          description={t("bankTransfer.termValue")}
          showInfo
        />
      </div>

      {transferError && <p className={styles.errorMessage}>{transferError}</p>}

      <button disabled={isLoading} type="submit" className={styles.sendButton}>
        {t("bankTransfer.transferMoney")}
      </button>
    </form>
  );
};
