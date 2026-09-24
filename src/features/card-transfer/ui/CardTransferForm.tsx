import { useState, useEffect, useRef } from "react";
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
import Tesseract from "tesseract.js";
import { useDebitMutation } from "@/entities/account/api/account-api";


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
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isScannerOpenRef = useRef(false);
  const [scanError, setScanError] = useState<string | null>(null);
  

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


const closeScanner = () => {
  setIsScannerOpen(false);
  setScanError(null);
  if (streamRef.current) {
    streamRef.current.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }
};

useEffect(() => {
  if (!isScannerOpen) return;

  setScanError(null);
  let isActive = true;

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setScanError(t("scanner.browserNotSupported"));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });

      if (!isActive) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn("Ошибка доступа к камере:", err);
      setScanError(t("scanner.cameraAccessError"));
    }
  };

  startCamera();

  return () => {
    isActive = false;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };
}, [isScannerOpen, t]);

useEffect(() => {
  isScannerOpenRef.current = isScannerOpen;
}, [isScannerOpen]);

const handleRecognize = async () => {
    if (!videoRef.current) return;
    setIsRecognizing(true);

    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

       const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
const data = imageData.data;
for (let i = 0; i < data.length; i += 4) {
  const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  data[i] = gray;
  data[i + 1] = gray;
  data[i + 2] = gray;
}

ctx.putImageData(imageData, 0, 0);

        const { data: ocrData } = await Tesseract.recognize(canvas, "eng", {
          tessedit_char_whitelist: "0123456789",
        });

        if (!isScannerOpenRef.current) return;

        const digits = ocrData.text.replace(/\D/g, "");
if (digits.length >= CARD_NUMBER_LENGTH) {
  const number = digits.slice(0, CARD_NUMBER_LENGTH);

  if (validateCard(number).isValid) {
    setCardNumber(number);
    setRecipientName("AR Jonson");
    closeScanner();
  } else {
    setScanError(t("scanner.invalidCard"));
  }
} else {
  setScanError(t("scanner.recognizeError"));
}
      }
   } catch (err) {
  console.warn("Ошибка распознавания:", err);
  setScanError(t("scanner.recognizeError"));
} finally {
      setIsRecognizing(false);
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
  onClick={() => {
    setScanError(null); 
    setIsScannerOpen(true);
  }}
>
  <CropFreeIcon sx={{ fill: "var(--color-primary, #1a73e8)", width: 28 }} />
</IconButton>
          </div>
        </Box>

{/* ===== Модальное окно сканера ===== */}
{isScannerOpen && (
  <div className={styles.scannerOverlay}>
    <div className={styles.scannerContainer}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={styles.scannerVideo}
      />

      <button
        onClick={handleRecognize}
        className={`${styles.scannerCloseButton} ${styles.scannerRecognizeButton}`}
        disabled={isRecognizing}
      >
        {isRecognizing ? t("scanner.recognizing") : t("scanner.scan")}
      </button>

      <button
        onClick={closeScanner}
        className={`${styles.scannerCloseButton} ${styles.scannerCloseSecondary}`}
      >
        {t("scanner.close")}
      </button>

     {scanError && (
        <div className={styles.scannerError}>
          {scanError}
        </div>
      )}
    </div>
  </div>
)}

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

