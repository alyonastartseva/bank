import { Box } from "@mui/material";
import styles from "./PreliminaryCalculation.module.css";
import { useTranslation } from "react-i18next";
import { formatCurrency } from "@/shared/lib/validation/formatters";
import { calculateLoan } from "@/shared/lib/calculateLoan";
import type { CurrencyCode } from "@/entities/currency";

interface PreliminaryCalculationProps {
  loanAmount: number;
  months: number;
  paymentType: string;
  currency: CurrencyCode;
}

export const PreliminaryCalculation = ({
  loanAmount,
  months,
  paymentType,
  currency,
}: PreliminaryCalculationProps) => {
  const { t, i18n } = useTranslation();

  const {
    monthlyPayment,
    annualRate,
    overpayment,
    totalAmount,
    firstPayment,
    lastPayment,
  } = calculateLoan({
    loanAmount,
    months,
    paymentType,
  });
  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <p className={styles.label}>{t("loanApplication.calculation.title")}</p>

        <Box className={styles.row}>
          <Box className={styles.column}>
            <p className={styles.columnName}>
              {t("loanApplication.calculation.monthlyPayment")}
            </p>
            <p className={styles.columnAmount}>
              {paymentType === "annuity"
                ? formatCurrency(monthlyPayment, currency, i18n.language)
                : `${formatCurrency(lastPayment, currency, i18n.language)} - ${formatCurrency(firstPayment, currency, i18n.language)}`}
            </p>
          </Box>

          <Box className={styles.column}>
            <p className={styles.columnName}>
              {t("loanApplication.calculation.interestRate")}
            </p>
            <p className={styles.columnAmount}>
              {annualRate}% {t("loanApplication.calculation.perYear")}
            </p>
          </Box>

          <Box className={styles.column}>
            <p className={styles.columnName}>
              {t("loanApplication.calculation.overpayment")}
            </p>
            <p className={styles.columnAmount}>
              {formatCurrency(overpayment, currency, i18n.language)}
            </p>
          </Box>

          <Box className={styles.column}>
            <p className={styles.columnName}>
              {t("loanApplication.calculation.totalAmount")}
            </p>
            <p className={styles.columnAmount}>
              {formatCurrency(totalAmount, currency, i18n.language)}
            </p>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
