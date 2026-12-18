import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import type { TransactionDirection } from "@/entities/transaction/model/transactionDirection";
import { statusCreditMap } from "@/entities/transaction/lib/transactionDescriptionMaps";
import { formatCurrency } from "@/shared/lib/validation/formatters";

import styles from "./ShortDescription.module.css";

type ShortDescriptionProps = {
  icon: string;
  name: string;
  category: string;
  amount: number;
  currency: string;
  direction?: TransactionDirection;
};

const ShortDescription = ({
  icon,
  name,
  category,
  amount,
  currency,
  direction,
}: ShortDescriptionProps) => {
  const { t, i18n } = useTranslation();

  const formattedCurrency = formatCurrency(amount, currency, i18n.language);
  const amountPrefix = direction ? statusCreditMap[direction] : "";
  const displayName =
    name || t("transactionDetails.fallbackName", { defaultValue: "Банковский перевод" });

  return (
    <Box component="section" className={styles.card}>
      <Box className={styles.top}>
        <Box className={styles.iconContainer}>
          <Box
            className={styles.brandLogo}
            component="img"
            alt="transaction"
            src={icon}
          />
        </Box>

        <Box className={styles.textContainer}>
          <Typography className={styles.name}>{displayName}</Typography>
          <Typography className={styles.category}>
            {t(`transactionDetails.category.${category}`, { defaultValue: category })}
          </Typography>
        </Box>
      </Box>

      <Typography className={styles.amount}>
        {amountPrefix ? `${amountPrefix} ` : ""}
        {formattedCurrency}
      </Typography>
    </Box>
  );
};

export { ShortDescription };
