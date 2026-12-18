import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import NotesOutlinedIcon from "@mui/icons-material/NotesOutlined";
import TagIcon from "@mui/icons-material/Tag";
import { useTranslation } from "react-i18next";

import type { TransactionStatus } from "@/entities/transaction/model/transactionStatus";
import CopyItem from "@/shared/ui/CopyItem/CopyItem";
import { formatDate, formatTime } from "@/shared/lib/validation/formatters";
import { statusIconsMap, statusStylesMap } from "../../../lib/transactionDescriptionMaps";

import styles from "./TransactionDescription.module.css";

type DescriptionProps = {
  id: string;
  sourceAccountId: string;
  category: string;
  status: TransactionStatus;
  createdAt: string;
  description: string;
};

type DetailRowProps = {
  icon: ReactNode;
  label: string;
  children: ReactNode;
};

const formatAccountMask = (accountId: string): string => {
  if (!accountId) return "—";

  return accountId.length > 4 ? `••• ${accountId.slice(-4)}` : accountId;
};

const DetailRow = ({ icon, label, children }: DetailRowProps) => {
  return (
    <Box className={styles.row}>
      <Box component="span" className={styles.label}>
        <Box component="span" className={styles.rowIcon}>
          {icon}
        </Box>
        {label}
      </Box>
      <Box component="span" className={styles.value}>
        {children}
      </Box>
    </Box>
  );
};

const TransactionDescription = ({
  id,
  sourceAccountId,
  category,
  status,
  createdAt,
  description,
}: DescriptionProps) => {
  const { t, i18n } = useTranslation();

  const formattedDate = formatDate(createdAt, i18n.language);
  const formattedTime = formatTime(createdAt, i18n.language);
  const StatusIcon = statusIconsMap[status];

  return (
    <Box component="section" className={styles.card}>
      <Typography component="h2" className={styles.title}>
        {t("transactionDetails.title")}
      </Typography>

      <Box className={styles.rows}>
        <DetailRow icon={<StatusIcon />} label={t("transactionDetails.labels.status")}>
          <Box
            component="span"
            className={`${styles.statusPill} ${styles[statusStylesMap[status]]}`}
          >
            <StatusIcon className={styles.statusIcon} />
            {t(`transactionDetails.status.${status}`)}
          </Box>
        </DetailRow>

        <DetailRow
          icon={<CalendarTodayIcon />}
          label={t("transactionDetails.labels.dateTime")}
        >
          {formattedDate}, {formattedTime}
        </DetailRow>

        <DetailRow
          icon={<CreditCardOutlinedIcon />}
          label={t("transactionDetails.labels.sourceAccount")}
        >
          {formatAccountMask(sourceAccountId)}
        </DetailRow>

        <DetailRow
          icon={<LayersOutlinedIcon />}
          label={t("transactionDetails.labels.category")}
        >
          {t(`transactionDetails.category.${category}`, { defaultValue: category })}
        </DetailRow>

        <DetailRow
          icon={<TagIcon />}
          label={t("transactionDetails.labels.transactionId")}
        >
          <CopyItem value={id} variant="inline" />
        </DetailRow>

        <DetailRow
          icon={<NotesOutlinedIcon />}
          label={t("transactionDetails.labels.description")}
        >
          {description || "—"}
        </DetailRow>
      </Box>
    </Box>
  );
};

export { TransactionDescription };
