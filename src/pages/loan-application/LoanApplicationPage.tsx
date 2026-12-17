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
import { useNavigate } from "react-router-dom";
import { IconButton } from "@mui/material";
import ArrowBackIosOutlinedIcon from "@mui/icons-material/ArrowBackIosOutlined";
import { AppRoutes } from "@/shared/config/routes";

const LoanApplicationPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loanAmount, setLoanAmount] = useState(10000);
  const [months, setMonths] = useState(24);
  const [paymentType, setPaymentType] = useState("annuity");
  return (
    <Container className={styles.pageContainer}>
      <ProfileHeader />

      <Box className={styles.content}>
        <Box className={styles.heading}>
          <Box className={styles.titleRow}>
            <IconButton aria-label="back" onClick={() => navigate(AppRoutes.HOME)}>
              <ArrowBackIosOutlinedIcon /> 
            </IconButton>
          </Box>
          <p className={styles.text}>{t("loanApplication.description")}</p>
        </Box>
        <LoanAmount currency="USD" value={loanAmount} onChange={setLoanAmount} />
        <Box className={styles.loanSettings}>
          <LoanTerm value={months} onChange={setMonths} />
          <LoanPaymentType value={paymentType} onChange={setPaymentType} />
        </Box>
        <PreliminaryCalculation
          loanAmount={loanAmount}
          months={months}
          paymentType={paymentType}
          currency="USD"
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
