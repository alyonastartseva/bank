import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { Container, Box } from "@mui/material";
import styles from "./LoanApplicationPage.module.css";
import { LoanAmount } from "@/widgets/loan-amount-range-slider/LoanAmount";
import { LoanPaymentType } from "@/widgets/loan-payment-type/LoanPaymentType";
import { LoanTerm } from "@/widgets/loan-term/LoanTerm";
import { PreliminaryCalculation } from "@/widgets/loan-preliminary-calculation/PreliminaryCalculation";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { LoanInfo } from "@/widgets/loan-info/LoanInfo";
import { cardMock } from "@/widgets/card/cardMock";

const LoanApplicationPage = () => {
  const { t } = useTranslation();
  const [loanAmount, setLoanAmount] = useState(10000);
  const [months, setMonths] = useState(24);
  const [paymentType, setPaymentType] = useState("annuity");
  return (
    <Container className={styles.pageContainer}>
      <ProfileHeader />

      <Box className={styles.content}>
        <Box className={styles.heading}>
          <h2 className={styles.topupTitle}> {t("loanApplication.title")}</h2>
          <p className={styles.text}>{t("loanApplication.description")}</p>
        </Box>
        <LoanAmount
          currency={cardMock.currency ?? "USD"}
          value={loanAmount}
          onChange={setLoanAmount}
        />
        <Box className={styles.loanSettings}>
          <LoanTerm value={months} onChange={setMonths} />
          <LoanPaymentType value={paymentType} onChange={setPaymentType} />
        </Box>
        <PreliminaryCalculation
          loanAmount={loanAmount}
          months={months}
          paymentType={paymentType}
          currency={cardMock.currency ?? "USD"}
        />
        <LoanInfo />
      </Box>
      <Box className={styles.contentBtn}>
        <button className={styles.continueBtn}>{t("loanApplication.continue")}</button>
        <button className={styles.anotherOptionBtn}>
          {t("loanApplication.calculateAnother")}
        </button>
      </Box>
    </Container>
  );
};
export default LoanApplicationPage;
