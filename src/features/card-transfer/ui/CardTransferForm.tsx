import { useState} from "react";
import { useTranslation } from "react-i18next";
import { Avatar, AvatarGroup, Box, IconButton } from "@mui/material";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CropFreeIcon from "@mui/icons-material/CropFree";
import PersonIcon from "@mui/icons-material/Person";
import styles from "./CardTransferForm.module.css";
import { cardMock } from "@/widgets/card/cardMock";
import type { cardType } from "@/shared/types/cardType";
import { formatCardNumber, lastDigits, parseCardNumber } from "@/shared/ui/Input/masks";
import { validateCard } from "@/shared/ui/Input/validators";
import { useDebitMutation } from "@/entities/account/api/account-api";
import { useCardScanner } from "@/shared/hooks/useCardScanner";
import { ScannerModal } from "@/shared/ui/ScannerModal/ScannerModal";


const cards: (cardType & { balance: string })[] = [
  { ...cardMock, balance: "2 458,65" },
  {
    id: "card-2",
    number: "5412751234567890",
    holder: "AR Jonson",
    expiryDate: "12/2028",
    cvv: "123",
    brand: "mastercard",
    balance: "1 200,00",
  },
  {
    id: "card-3",
    number: "4000123412341234",
    holder: "AR Jonson",
    expiryDate: "08/2029",
    cvv: "456",
    brand: "mastercard",
    balance: "5 430,00",
  },
];

const iconSx = { fill: "var(--color-text-secondary)", width: 24 };
const CARD_NUMBER_LENGTH = 16;

export const CardTransferForm = () => {
  const { t } = useTranslation();
  const [transferRequest, { isLoading }] = useDebitMutation();
  const [requestError, setRequestError] = useState<string>("");
  const [selectedCard, setSelectedCard] = useState(cards[0]);
  const [showCardSelector, setShowCardSelector] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [recipientName, setRecipientName] = useState("");

 const {
    isScannerOpen,
    isRecognizing,
    scanError,
    videoRef,
    openScanner,
    closeScanner,
    handleRecognize,
  } = useCardScanner({
    onScan: (number) => {
      setCardNumber(number);
      setRecipientName("AR Jonson");
    },
  });

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const parsed = parseCardNumber(raw);
    setCardNumber(parsed);

    if (parsed.length === CARD_NUMBER_LENGTH && validateCard(parsed).isValid) {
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
      idempotencyKey: idempotencyKey,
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
        <Box
          className={styles.cardBlock}
          sx={{ cursor: "pointer" }}
          onClick={() => setShowCardSelector(!showCardSelector)}
        >
          <span className={styles.blockLabel}>{t("cardTransfer.fromCard")}</span>

          <div className={styles.cardSelectorRow}>
            <Box className={styles.brandLogo}>
              <AvatarGroup sx={{ gap: "1px" }}>
                <Avatar sx={{ bgcolor: "#eb0a24" }} />
                <Avatar sx={{ bgcolor: "#F79F1A" }} />
              </AvatarGroup>
            </Box>

            <div className={styles.cardSelectorInfo}>
              <div className={styles.cardBrandRow}>
                <span className={styles.cardBrandName}>Mastercard</span>
                <span className={styles.cardLastDigits}>
                  &#8226;&#8226;&#8226;&#8226; {lastDigits(selectedCard.number)}
                </span>
                <span className={styles.currencyBadge}>USD</span>
              </div>
              <span className={styles.availableLabel}>{t("cardTransfer.available")}</span>
              <span className={styles.availableAmount}>{selectedCard.balance} USD</span>
            </div>

            <IconButton sx={{ padding: 0, flexShrink: 0 }}>
              <KeyboardArrowDownIcon
                sx={{
                  fill: "var(--color-text-secondary)",
                  fontSize: 24,
                  transform: showCardSelector ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                }}
              />
            </IconButton>
          </div>

          {showCardSelector && (
            <div className={styles.cardList}>
              {cards.map((card) => (
                <div
                  key={card.id}
                  className={`${styles.cardListItem} ${
                    selectedCard.id === card.id ? styles.cardListItemSelected : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCard(card);
                    setShowCardSelector(false);
                  }}
                >
                  <span className={styles.cardBrandName}>
                    Mastercard &#8226;&#8226;&#8226;&#8226; {lastDigits(card.number)}
                  </span>
                  <span className={styles.cardBalance}>{card.balance} USD</span>
                </div>
              ))}
            </div>
          )}
        </Box>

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
  sx={{ flexShrink: 0, padding: 0 }}
  onClick={openScanner}
>
  <CropFreeIcon sx={{ fill: "var(--color-primary, #1a73e8)", width: 28 }} />
</IconButton>
          </div>
        </Box>

{/* ===== Модальное окно сканера ===== */}
<ScannerModal
  isOpen={isScannerOpen}
  isRecognizing={isRecognizing}
  scanError={scanError}
  videoRef={videoRef}
  onRecognize={handleRecognize}
  onClose={closeScanner}
/>

        {/* Получатель */}
        <Box className={styles.cardBlock}>
          <div className={styles.optionRow}>
            <PersonIcon sx={iconSx} />
            <div className={styles.optionContent}>
              <p>{t("cardTransfer.recipient")}</p>
              {recipientName ? (
                <span className={styles.recipientName}>{recipientName}</span>
              ) : (
                <span>{t("cardTransfer.recipientPlaceholder")}</span>
              )}
            </div>
          </div>
        </Box>

        {/* Комиссия */}
        <Box className={styles.cardBlock}>
          <div className={styles.optionRow}>
            <PercentOutlinedIcon sx={iconSx} />
            <div className={styles.optionContent}>
              <p>{t("cardTransfer.commission")}</p>
            </div>
            <span className={styles.commissionValue}>{t("cardTransfer.free")}</span>
          </div>
        </Box>

        {/* Срок зачисления */}
        <Box className={styles.cardBlock}>
          <div className={styles.optionRow}>
            <ScheduleOutlinedIcon sx={iconSx} />
            <div className={styles.optionContent}>
              <p>{t("cardTransfer.term")}</p>
              <span>{t("cardTransfer.instantly")}</span>
            </div>
            <InfoOutlinedIcon
              sx={{
                fill: "var(--color-primary, #1a73e8)",
                width: 22,
                cursor: "pointer",
              }}
            />
          </div>
        </Box>
      </div>

      {requestError && <p className={styles.errorMessage}>{requestError}</p>}

      <button disabled={isLoading} type="submit" className={styles.sendButton}>
        {t("cardTransfer.transferMoney")}
      </button>
    </form>
  );
};

