import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { AppRoutes } from "@/shared/config/routes";
import { USD_TO_EUR_RATE } from "../../model/mocks";
import styles from "./TransferBetweenAccounts.module.css";
import {
  AccountBalanceOutlined,
  PercentOutlined,
  AccountBalanceWalletOutlined,
  AccessTimeOutlined,
  HistoryOutlined,
  ArrowForward,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useDebitMutation, useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import { useGetMyCardsQuery } from "@/entities/card/api/card-api";
import { Menu, MenuItem, CircularProgress, Alert } from "@mui/material";
import type { TransferAccount } from "../../model/types";
import { TransferAccountCard } from "../TransferAccountCard/TransferAccountCard";

const EXCHANGE_RATE_PRECISION = 4;
const CURRENCY_PRECISION = 2;

export function TransferBetweenAccounts({ amount }: { amount: string }) {
  const { t } = useTranslation();
  const [transferMoneyAction, { isLoading }] = useDebitMutation();

  const { data: cardsData, isLoading: isCardsLoading } = useGetMyCardsQuery();
const { data: accountsData, isLoading: isAccountsLoading } = useGetMyAccountsQuery();

  const cards = cardsData?.content ?? [];
  const accounts = accountsData?.content ?? [];

  const [sourceCardId, setSourceCardId] = useState("");
  const [targetCardId, setTargetCardId] = useState("");
  const [sourceAnchor, setSourceAnchor] = useState<HTMLElement | null>(null);
  const [targetAnchor, setTargetAnchor] = useState<HTMLElement | null>(null);
  const [requestError, setRequestError] = useState("");

  const getAccountByCard = (card: (typeof cards)[number]): TransferAccount | undefined => {
    const account = accounts.find((a) => a.externalId === card.accountId);
    if (!account) return undefined;

    const brandMap: Record<string, TransferAccount["brand"]> = {
      VISA: "Visa",
      MASTERCARD: "Mastercard",
    };

    return {
      id: account.externalId,
      brand: brandMap[card.paymentSystem?.toUpperCase()] || "MIR",
      lastFourDigits: card.last4 || "",
      currency: account.currency as TransferAccount["currency"],
      balance: account.balance ?? 0,
    };
  };

  useEffect(() => {
    const activeCards = cards.filter(
      (card) => card.status === "ACTIVE" && getAccountByCard(card)
    );

    if (activeCards.length < 2) return;

    const selectedSource = activeCards.find((card) => card.cardId === sourceCardId);
    const source = selectedSource ?? activeCards[0];

    if (!selectedSource) {
      setSourceCardId(source.cardId);
    }

    const selectedTarget = activeCards.find(
      (card) => card.cardId === targetCardId && card.accountId !== source.accountId
    );

    if (!selectedTarget) {
      const target = activeCards.find((card) => card.accountId !== source.accountId);
      if (target) setTargetCardId(target.cardId);
    }
  }, [cards, accounts, sourceCardId, targetCardId]);

  const sourceCard = cards.find((card) => card.cardId === sourceCardId);
  const targetCard = cards.find((card) => card.cardId === targetCardId);

  const sourceAccount = sourceCard ? getAccountByCard(sourceCard) : undefined;
  const targetAccount = targetCard ? getAccountByCard(targetCard) : undefined;

  const numericAmount = Number(amount);

  const exchangeRate =
    sourceAccount?.currency === "USD" && targetAccount?.currency === "EUR"
      ? USD_TO_EUR_RATE
      : 1 / USD_TO_EUR_RATE;

  const recipientAmount = numericAmount * exchangeRate;
  const targetBalanceAfterTransfer = (targetAccount?.balance ?? 0) + recipientAmount;

  const handleSelectCard = (cardId: string, type: "source" | "target") => {
    const card = cards.find((item) => item.cardId === cardId);
    const account = card ? getAccountByCard(card) : undefined;
    const otherAccount = type === "source" ? targetAccount : sourceAccount;

    if (!account || account.id === otherAccount?.id) return;

    if (type === "source") {
      setSourceCardId(cardId);
      setSourceAnchor(null);
    } else {
      setTargetCardId(cardId);
      setTargetAnchor(null);
    }
  };

  const handleSwap = () => {
    setSourceCardId(targetCardId);
    setTargetCardId(sourceCardId);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!sourceAccount || !targetAccount || sourceAccount.id === targetAccount.id) {
      setRequestError(t("transferBetweenAccounts.selectCardError"));
      return;
    }

    try {
      setRequestError("");

      await transferMoneyAction({
        sourceAccountId: sourceAccount.id,
        targetAccountId: targetAccount.id,
        amount: numericAmount,
        currency: sourceAccount.currency,
        idempotencyKey: crypto.randomUUID(),
      }).unwrap();
    } catch {
      setRequestError(t("transferBetweenAccounts.requestError"));
    }
  };

  const CardMenu = ({
    anchor,
    onClose,
    onSelect,
    selectedId,
    disabledAccountId,
  }: {
    anchor: HTMLElement | null;
    onClose: () => void;
    onSelect: (id: string) => void;
    selectedId: string;
    disabledAccountId: string;
  }) => (
    <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={onClose}>
      {cards.map((card) => (
        <MenuItem
          key={card.cardId}
          disabled={
            card.status !== "ACTIVE" ||
            getAccountByCard(card)?.id === disabledAccountId ||
            !getAccountByCard(card)
          }
          selected={selectedId === card.cardId}
          onClick={() => onSelect(card.cardId)}
        >
          {card.paymentSystem}{" "}
          {card.last4 ? `•••• ${card.last4}` : "Номер карты не указан"}
        </MenuItem>
      ))}
    </Menu>
  );

if (isCardsLoading) return <CircularProgress />;
if (!sourceAccount || !targetAccount) return <Alert severity="info">У вас нет активных карт</Alert>;

  return (
    <form onSubmit={handleSubmit} className={styles.page}>
      <div className={styles.pageActions}>
        <Link to={AppRoutes.TRANSACTION_HISTORY} className={styles.historyLink}>
          <HistoryOutlined aria-hidden="true" />
          <span>{t("transferBetweenAccounts.history")}</span>
        </Link>
      </div>

      <div className={styles.accountsRow}>
        <TransferAccountCard
          title={t("transferBetweenAccounts.source")}
          account={sourceAccount}
          balanceLabel={t("transferBetweenAccounts.available")}
          balance={sourceAccount.balance}
          onSelectClick={(e) => setSourceAnchor(e.currentTarget)}
        />

        <CardMenu
          anchor={sourceAnchor}
          onClose={() => setSourceAnchor(null)}
          onSelect={(id) => handleSelectCard(id, "source")}
          selectedId={sourceCardId}
          disabledAccountId={targetAccount.id}
        />

        <button type="button" className={styles.swapButton} onClick={handleSwap}>
          <ArrowForward className={styles.swapIcon} aria-hidden="true" />
        </button>

        <TransferAccountCard
          title={t("transferBetweenAccounts.destination")}
          account={targetAccount}
          balanceLabel={t("transferBetweenAccounts.afterTransfer")}
          balance={targetBalanceAfterTransfer}
          onSelectClick={(e) => setTargetAnchor(e.currentTarget)}
        />

        <CardMenu
          anchor={targetAnchor}
          onClose={() => setTargetAnchor(null)}
          onSelect={(id) => handleSelectCard(id, "target")}
          selectedId={targetCardId}
          disabledAccountId={sourceAccount.id}
        />
      </div>

      <div className={styles.details}>
        <DetailSection
          icon={<AccountBalanceOutlined />}
          title={t("transferBetweenAccounts.exchangeRate")}
        >
          <div className={styles.detailsValue}>
            1 {sourceAccount.currency} ={" "}
            {exchangeRate.toFixed(EXCHANGE_RATE_PRECISION)} {targetAccount.currency}
          </div>
        </DetailSection>

        <DetailSection
          icon={<PercentOutlined />}
          title={t("transferBetweenAccounts.commission")}
        >
          <div className={styles.taxFree}>{t("transferBetweenAccounts.free")}</div>
        </DetailSection>

        <DetailSection
          icon={<AccountBalanceWalletOutlined />}
          title={t("transferBetweenAccounts.recipientGets")}
        >
          <div className={styles.recipientValue}>
            <span className={styles.recipientCurrency}>{targetAccount.currency}</span>
            <span>{recipientAmount.toFixed(CURRENCY_PRECISION)}</span>
          </div>
        </DetailSection>

        <DetailSection
          icon={<AccessTimeOutlined />}
          title={t("transferBetweenAccounts.processingTime")}
        >
          <div className={styles.detailsTiming}>
            {t("transferBetweenAccounts.instantly")}
          </div>
        </DetailSection>

        {requestError && <p className={styles.errorMessage}>{requestError}</p>}

        <button type="submit" disabled={isLoading} className={styles.transferButton}>
          {t("transferBetweenAccounts.transferButton")}
        </button>
      </div>
    </form>
  );
}

function DetailSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.detailsCard}>
      <div className={styles.detailsMain}>
        <span className={styles.detailsIcon}>{icon}</span>
        <div className={styles.detailsContent}>
          <div className={styles.detailsTitle}>{title}</div>
          {children}
        </div>
      </div>
    </section>
  );
}
