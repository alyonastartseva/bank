import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Box, IconButton } from "@mui/material";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import CropFreeIcon from "@mui/icons-material/CropFree";
import PersonIcon from "@mui/icons-material/Person";
import styles from "./CardTransferForm.module.css";
import { formatCardNumber, parseCardNumber } from "@/shared/ui/Input/masks";
import { validateCard } from "@/shared/ui/Input/validators";
import { TransferCardSelector } from "@/shared/ui/TransferCardSelector";
import { transferCards, type TransferCard } from "@/shared/constants/transferCards";
import { TransferOptionRow } from "@/shared/ui/TransferOptionRow";
import { useDebitMutation } from "@/entities/account/api/account-api";
import { CardScanner } from "./CardScanner/CardScanner";

const iconSx = { fill: "var(--color-text-secondary)", width: 24 };

export const CardTransferForm = () => {
  const { t } = useTranslation();
  const [transferRequest, { isLoading }] = useDebitMutation();
  const [requestError, setRequestError] = useState<string>("");
  const [selectedCard, setSelectedCard] = useState<TransferCard>(transferCards[0]);
  const [cardNumber, setCardNumber] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const parsed = parseCardNumber(raw);
    setCardNumber(parsed);

    if (parsed.length === 16 && validateCard(parsed).isValid) {
      setRecipientName("AR Jonson");
    } else {
      setRecipientName("");
    }
  };
  const handleChange = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const idempotencyKey = crypto.randomUUID();
      await transferRequest({
        sourceAccountId: selectedCard.id,
        targetAccountId: cardNumber,
        amount: 100,
        currency: "USD",
        idempotencyKey,
      }).unwrap();
      setRequestError("");
      setCardNumber("");
    } catch {
      setRequestError(t(`cardTransfer.requestError`));
    }
  };
  return (
    <form onSubmit={handleChange}>
      <div className={styles.contentWrapper}>
        {/* С карты */}
        <TransferCardSelector
          cards={transferCards}
          selectedCard={selectedCard}
          onSelect={setSelectedCard}
          label={t("cardTransfer.fromCard")}
          availableLabel={t("cardTransfer.available")}
        />

        {/* Номер карты получателя */}
        <Box className={styles.cardBlock}>
          <div className={styles.cardInputRow}>
            <CreditCardIcon sx={{ ...iconSx, flexShrink: 0 }} />
            <div className={styles.cardInputField}>
              <label className={styles.blockLabel} htmlFor="cardNumber">
                {t("cardTransfer.cardNumber")}
              </label>
              <input
                id="cardNumber"
                type="text"
                className={styles.cardInput}
                placeholder="0000 0000 0000 0000"
                aria-label={t("cardTransfer.cardNumber")}
                value={formatCardNumber(cardNumber)}
                onChange={handleCardNumberChange}
                maxLength={19}
                inputMode="numeric"
              />
            </div>
            <IconButton
              type="button"
              onClick={() => setIsScannerOpen(true)}
              sx={{ flexShrink: 0, padding: 0 }}
              aria-label="Сканировать карту"
            >
              <CropFreeIcon sx={{ fill: "#1a73e8", width: 28 }} />
            </IconButton>
          </div>
        </Box>

        {/* Получатель */}
        <TransferOptionRow
          icon={<PersonIcon sx={iconSx} />}
          title={t("cardTransfer.recipient")}
          description={
            recipientName ? (
              <span className={styles.recipientName}>{recipientName}</span>
            ) : (
              t("cardTransfer.recipientPlaceholder")
            )
          }
        />

        {/* Комиссия */}
        <TransferOptionRow
          icon={<PercentOutlinedIcon sx={iconSx} />}
          title={t("cardTransfer.commission")}
          value={t("cardTransfer.free")}
        />

        {/* Срок зачисления */}
        <TransferOptionRow
          icon={<ScheduleOutlinedIcon sx={iconSx} />}
          title={t("cardTransfer.term")}
          description={t("cardTransfer.instantly")}
          showInfo
        />
      </div>

      {requestError && <p className={styles.errorMessage}>{requestError}</p>}

      <button disabled={isLoading} type="submit" className={styles.sendButton}>
        {t("cardTransfer.transferMoney")}
      </button>

      {isScannerOpen && (
        <CardScanner
          open={isScannerOpen}
          onClose={() => setIsScannerOpen(false)}
          onScan={(number) => {
            setCardNumber(number);
            if (number.length === 16 && validateCard(number).isValid) {
              setRecipientName("AR Jonson");
            } else {
              setRecipientName("");
            }
          }}
        />
      )}
    </form>
  );
};
