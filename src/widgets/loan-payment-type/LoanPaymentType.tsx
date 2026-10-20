import { Box, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import styles from "./LoanPaymentType.module.css";
import { useTranslation } from "react-i18next";

interface LoanPaymentTypeProps {
  value: string;
  onChange: (value: string) => void;
}

export const LoanPaymentType = ({ value, onChange }: LoanPaymentTypeProps) => {
  const { t } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };
  return (
    <Box className={styles.wrapper}>
      <Box className={styles.card}>
        <p className={styles.label}>{t("loanApplication.paymentType.title")}</p>

        <RadioGroup className={styles.radioGroup} value={value} onChange={handleChange}>
          <Box className={styles.option}>
            <FormControlLabel
              className={styles.labelText}
              value="annuity"
              control={<Radio />}
              label={t("loanApplication.paymentType.annuity")}
            />
            <p className={styles.secondaryText}>
              {t("loanApplication.paymentType.annuityDescription")}
            </p>
          </Box>

          <Box className={styles.option}>
            <FormControlLabel
              className={styles.labelText}
              value="differentiated"
              control={<Radio />}
              label={t("loanApplication.paymentType.differentiated")}
            />
            <p className={styles.secondaryText}>
              {t("loanApplication.paymentType.differentiatedDescription")}
            </p>
          </Box>
        </RadioGroup>
      </Box>
    </Box>
  );
};
