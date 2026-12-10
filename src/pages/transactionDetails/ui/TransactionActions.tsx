import FileDownloadIcon from "@mui/icons-material/FileDownload";
import ReplayIcon from "@mui/icons-material/Replay";
import ShareIcon from "@mui/icons-material/Share";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { statusCreditMap } from "@/entities/transaction/lib/transactionDescriptionMaps";
import type { TransactionDetailsViewModel } from "@/entities/transaction/model/transactionViewModel";
import { showToast } from "@/entities/slices/toastSlice";
import { useAppDispatch } from "@/shared/hooks/hooksReducer";
import { AppRoutes } from "@/shared/config/routes";
import {
  formatCurrency,
  formatDate,
  formatTime,
} from "@/shared/lib/validation/formatters";
import { ToastTypeEnum } from "@/shared/types/enums";

import styles from "./TransactionActions.module.css";

type TransactionActionsProps = {
  transaction: TransactionDetailsViewModel;
};

const TransactionActions = ({ transaction }: TransactionActionsProps) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const amountPrefix = transaction.direction
    ? statusCreditMap[transaction.direction]
    : "";

  const handleRepeat = () => {
    navigate(AppRoutes.INTERNAL_TRANSFER);
  };

  const handleDownloadReceipt = () => {
    const receipt = [
      t("transactionDetails.pageTitle"),
      `${t("transactionDetails.labels.description")}: ${transaction.description}`,
      `${t("transactionDetails.labels.status")}: ${t(
        `transactionDetails.status.${transaction.status}`
      )}`,
      `${t("transactionDetails.labels.dateTime")}: ${formatDate(
        transaction.createdAt,
        i18n.language
      )}, ${formatTime(transaction.createdAt, i18n.language)}`,
      `${t("transactionDetails.labels.sourceAccount")}: ${transaction.sourceAccountId}`,
      `${t("transactionDetails.labels.category")}: ${t(
        `transactionDetails.category.${transaction.category}`,
        { defaultValue: transaction.category }
      )}`,
      `${t("transactionDetails.labels.transactionId")}: ${transaction.id}`,
      `${t("transactionDetails.labels.amount")}: ${amountPrefix ? `${amountPrefix} ` : ""}${formatCurrency(
        transaction.amount,
        transaction.currency,
        i18n.language
      )}`,
    ].join("\n");

    const blob = new Blob([receipt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `receipt-${transaction.id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    dispatch(
      showToast({
        message: t("transactionDetails.actions.receiptDownloaded"),
        type: ToastTypeEnum.Success,
      })
    );
  };

  const handleShare = async () => {
    const shareData = {
      title: t("transactionDetails.pageTitle"),
      text: transaction.description || transaction.name,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        // При ошибке системного share переходим к копированию ссылки.
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      dispatch(
        showToast({
          message: t("transactionDetails.actions.linkCopied"),
          type: ToastTypeEnum.Success,
        })
      );
    } catch {
      dispatch(
        showToast({
          message: t("transactionDetails.actions.shareError"),
          type: ToastTypeEnum.Error,
        })
      );
    }
  };

  const handleSupport = () => {
    dispatch(showToast({ message: t("transactionDetails.actions.supportUnavailable") }));
  };

  const actions = [
    {
      label: t("transactionDetails.actions.repeat"),
      icon: ReplayIcon,
      onClick: handleRepeat,
    },
    {
      label: t("transactionDetails.actions.downloadReceipt"),
      icon: FileDownloadIcon,
      onClick: handleDownloadReceipt,
    },
    {
      label: t("transactionDetails.actions.share"),
      icon: ShareIcon,
      onClick: handleShare,
    },
    {
      label: t("transactionDetails.actions.support"),
      icon: SupportAgentIcon,
      onClick: handleSupport,
    },
  ];

  return (
    <Box component="div" className={styles.container}>
      {actions.map(({ label, icon: Icon, onClick }) => (
        <button
          key={label}
          type="button"
          className={styles.button}
          onClick={onClick}
          aria-label={label}
        >
          <span className={styles.icon}>
            <Icon />
          </span>
          <span className={styles.label}>{label}</span>
        </button>
      ))}
    </Box>
  );
};

export { TransactionActions };
