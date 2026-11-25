import { useState, useEffect } from "react";
import { TransferAccountCard } from "../TransferAccountCard/TransferAccountCard";
import { Link } from "react-router-dom";
import { AppRoutes } from "@/shared/config/routes";
import { transferAccounts, USD_TO_EUR_RATE } from "../../model/mocks";
import styles from "./TransferBetweenAccounts.module.css";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useTranslation } from "react-i18next";
import { useDebitMutation, useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import { useGetMyCardsQuery } from "@/entities/card/api/card-api";
import { Menu, MenuItem } from "@mui/material";
import type { TransferAccount } from "../../model/types";

interface TransferBetweenAccountsProps {
  amount: string;
}

export function TransferBetweenAccounts({ amount }: TransferBetweenAccountsProps) {
  const { t } = useTranslation();
  const [transferMoneyAction, { isLoading }] = useDebitMutation();
  const { data: cardsData } = useGetMyCardsQuery();
  const { data: accountsData } = useGetMyAccountsQuery();

  const cards = cardsData?.content ?? [];
  const accounts = accountsData?.content ?? [];

  const [sourceAccount, setSourceAccount] = useState<TransferAccount>(transferAccounts[0]);
  const [targetAccount, setTargetAccount] = useState<TransferAccount>(transferAccounts[1]);
  const [sourceCardId, setSourceCardId] = useState("");
  const [targetCardId, setTargetCardId] = useState("");
  const [sourceAnchor, setSourceAnchor] = useState<HTMLElement | null>(null);
  const [targetAnchor, setTargetAnchor] = useState<HTMLElement | null>(null);
  const [requestError, setRequestError] = useState("");

   const getTransferAccount = (card: (typeof cards)[number]): TransferAccount | undefined => {
    const account = accounts.find((acc) => acc.externalId === card.accountId);
    if (!account) return undefined;

   
    let brand: TransferAccount["brand"] = "MIR";
    if (card.paymentSystem?.toUpperCase() === "VISA") brand = "Visa";
    else if (card.paymentSystem?.toUpperCase() === "MASTERCARD") brand = "Mastercard";

    return {
      id: account.externalId,
      brand: brand,
      lastFourDigits: card.last4 || "****",
      currency: account.currency as TransferAccount["currency"],
      balance: account.balance || 0,
    };
  };

  useEffect(() => {
    if (!cards.length || !accounts.length) return;

    const availableCards = cards.filter(
      (card) => card.status === "ACTIVE" && getTransferAccount(card)
    );

    if (!sourceCardId && availableCards[0]) {
      setSourceCardId(availableCards[0].cardId);
      setSourceAccount(getTransferAccount(availableCards[0])!);
    }

    if (!targetCardId) {
      const card = availableCards.find((item) => item.cardId !== (sourceCardId || availableCards[0]?.cardId));

      if (card) {
        setTargetCardId(card.cardId);
        setTargetAccount(getTransferAccount(card)!);
      }
    }
  }, [cards, accounts, sourceCardId, targetCardId]);

  const handleSelectCard = (cardId: string, type: "source" | "target") => {
    const card = cards.find((item) => item.cardId === cardId);
    if (!card || cardId === (type === "source" ? targetCardId : sourceCardId)) return;

    const account = getTransferAccount(card);
    if (!account) return;

    if (type === "source") {
      setSourceCardId(cardId);
      setSourceAccount(account);
      setSourceAnchor(null);
    } else {
      setTargetCardId(cardId);
      setTargetAccount(account);
      setTargetAnchor(null);
    }

    setRequestError("");
  };

  const numericAmount = Number(amount);
  const isUsdToEur = sourceAccount.currency === "USD" && targetAccount.currency === "EUR";
  const exchangeRate = isUsdToEur ? USD_TO_EUR_RATE : 1 / USD_TO_EUR_RATE;
  const recipientAmount = numericAmount * exchangeRate;
  const targetBalanceAfterTransfer = targetAccount.balance + recipientAmount;

  const handleSwapAccounts = () => {
    setSourceAccount(targetAccount);
    setTargetAccount(sourceAccount);
    setSourceCardId(targetCardId);
    setTargetCardId(sourceCardId);
  };

  const handleChange = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setRequestError("");
      const idempotencyKey = crypto.randomUUID();

      await transferMoneyAction({
        sourceAccountId: sourceAccount.id,
        targetAccountId: targetAccount.id,
        amount: numericAmount,
        currency: sourceAccount.currency,
        idempotencyKey,
      }).unwrap();
    } catch {
      setRequestError(t("transferBetweenAccounts.requestError"));
    }
  };

  return (
    <form onSubmit={handleChange} className={styles.page}>
      <div className={styles.pageActions}>
        <Link to={AppRoutes.TRANSACTION_HISTORY} className={styles.historyLink}>
          <HistoryOutlinedIcon aria-hidden="true" />
          <span>{t("transferBetweenAccounts.history")}</span>
        </Link>
      </div>

      <div className={styles.accountsRow}>
        <TransferAccountCard
          title={t("transferBetweenAccounts.source")}
          account={sourceAccount}
          balanceLabel={t("transferBetweenAccounts.available")}
          balance={sourceAccount.balance}
          onSelectClick={(event) => setSourceAnchor(event.currentTarget)}
        />

        <Menu anchorEl={sourceAnchor} open={Boolean(sourceAnchor)} onClose={() => setSourceAnchor(null)}>
          {cards.map((card) => (
            <MenuItem
              key={card.cardId}
              disabled={card.status !== "ACTIVE" || card.cardId === targetCardId || !getTransferAccount(card)}
              selected={sourceCardId === card.cardId}
              onClick={() => handleSelectCard(card.cardId, "source")}
            >
              {card.paymentSystem} •••• {card.last4}
            </MenuItem>
          ))}
        </Menu>

        <button
          type="button"
          className={styles.swapButton}
          onClick={handleSwapAccounts}
          aria-label={t("transferBetweenAccounts.swapAccounts")}
        >
          <ArrowForwardIcon className={styles.swapIcon} aria-hidden="true" />
        </button>

        <TransferAccountCard
          title={t("transferBetweenAccounts.destination")}
          account={targetAccount}
          balanceLabel={t("transferBetweenAccounts.afterTransfer")}
          balance={targetBalanceAfterTransfer}
          onSelectClick={(event) => setTargetAnchor(event.currentTarget)}
        />

        <Menu anchorEl={targetAnchor} open={Boolean(targetAnchor)} onClose={() => setTargetAnchor(null)}>
          {cards.map((card) => (
            <MenuItem
              key={card.cardId}
              disabled={card.status !== "ACTIVE" || card.cardId === sourceCardId || !getTransferAccount(card)}
              selected={targetCardId === card.cardId}
              onClick={() => handleSelectCard(card.cardId, "target")}
            >
              {card.paymentSystem} •••• {card.last4}
            </MenuItem>
          ))}
        </Menu>
      </div>

      <div className={styles.details}>
        <section className={styles.detailsCard}>
          <div className={styles.detailsMain}>
            <AccountBalanceOutlinedIcon className={styles.detailsIcon} aria-hidden="true" />
            <div className={styles.detailsContent}>
              <div className={styles.detailsTitle}>
                {t("transferBetweenAccounts.exchangeRate")}
              </div>
              <div className={styles.detailsValue}>
                1 {sourceAccount.currency} = {exchangeRate.toFixed(4)}{" "}
                {targetAccount.currency}
              </div>
            </div>
          </div>
          <div className={styles.detailsMeta}>
            <span>{t("transferBetweenAccounts.updated")}</span>
            <InfoOutlinedIcon className={styles.infoIcon} aria-hidden="true" />
          </div>
        </section>

        <section className={styles.detailsCard}>
          <div className={styles.detailsMain}>
            <PercentOutlinedIcon className={styles.detailsIcon} aria-hidden="true" />
            <div className={styles.detailsTitle}>
              {t("transferBetweenAccounts.commission")}
            </div>
          </div>
          <div className={styles.taxFree}>{t("transferBetweenAccounts.free")}</div>
        </section>

        <section className={styles.detailsCard}>
          <div className={styles.detailsMain}>
            <AccountBalanceWalletOutlinedIcon className={styles.detailsIcon} aria-hidden="true" />
            <div className={styles.detailsContent}>
              <div className={styles.detailsTitle}>
                {t("transferBetweenAccounts.recipientGets")}
              </div>
              <div className={styles.recipientValue}>
                <span className={styles.recipientCurrency}>{targetAccount.currency}</span>
                <span>{recipientAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <InfoOutlinedIcon className={styles.infoIcon} aria-hidden="true" />
        </section>

        <section className={styles.detailsCard}>
          <div className={styles.detailsMain}>
            <AccessTimeOutlinedIcon className={styles.detailsIcon} aria-hidden="true" />
            <div className={styles.detailsContent}>
              <div className={styles.detailsTitle}>
                {t("transferBetweenAccounts.processingTime")}
              </div>
              <div className={styles.detailsTiming}>
                {t("transferBetweenAccounts.instantly")}
              </div>
            </div>
          </div>
        </section>

        {requestError && <p className={styles.errorMessage}>{requestError}</p>}

        <button type="submit" disabled={isLoading} className={styles.transferButton}>
          {t("transferBetweenAccounts.transferButton")}
        </button>
      </div>
    </form>
  );
}
