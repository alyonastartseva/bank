import { Box } from "@mui/material";
import styles from "./PreliminaryCalculation.module.css";
import { useTranslation } from "react-i18next";
import { formatCurrency } from "@/shared/lib/validation/formatters";

interface PreliminaryCalculationProps {
  loanAmount: number;
  months: number;
  paymentType: string;
  currency: string;
}

export const PreliminaryCalculation = ({
  loanAmount,
  months,
  paymentType,
  currency,
}: PreliminaryCalculationProps) => {
  const { t, i18n } = useTranslation();

  const annualRate = 9.5;
  const monthlyRate = annualRate / 12 / 100;

  let monthlyPayment = "";
  let totalAmount = 0;
  let overpayment = 0;

  if (paymentType === "annuity") {
    const annuityPayment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    monthlyPayment = formatCurrency(annuityPayment, currency, i18n.language);
    totalAmount = annuityPayment * months;
    overpayment = totalAmount - loanAmount;
  }

  if (paymentType === "differentiated") {
    const principalPayment = loanAmount / months;

    let remainingDebt = loanAmount;
    let totalInterest = 0;

    for (let month = 1; month <= months; month++) {
      const interestPayment = remainingDebt * monthlyRate;

      totalInterest += interestPayment;
      remainingDebt -= principalPayment;
    }

    overpayment = totalInterest;
    totalAmount = loanAmount + overpayment;

    const firstPayment = principalPayment + loanAmount * monthlyRate;

    const lastPayment = principalPayment + principalPayment * monthlyRate;

    monthlyPayment = `${formatCurrency(lastPayment, currency, i18n.language)} – ${formatCurrency(firstPayment, currency, i18n.language)}`;
  }

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <p className={styles.label}>{t("loanApplication.calculation.title")}</p>

        <Box className={styles.row}>
          <Box className={styles.column}>
            <p className={styles.columnName}>
              {t("loanApplication.calculation.monthlyPayment")}
            </p>
            <p className={styles.columnAmount}>{monthlyPayment}</p>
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
