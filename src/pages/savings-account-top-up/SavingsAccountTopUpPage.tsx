import { useState } from "react";
import { ArrowForward } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { CardBg } from "@/widgets/card/CardBg";
import { SavingsAccountTopUpAccount } from "@/widgets/savings-account-top-up-account/SavingsAccountTopUpAccount";
import { SavingsAccountTopUpAmount } from "@/widgets/savings-account-top-up-amount/SavingsAccountTopUpAmount";
import { SavingsAccountTopUpInfo } from "@/widgets/savings-account-top-up-info/SavingsAccountTopUpInfo";
import { SavingsAccountTopUpMethods } from "@/widgets/savings-account-top-up-methods/SavingsAccountTopUpMethods";
import type { TopUpMethod } from "@/widgets/savings-account-top-up/model";
import { SavingsAccountTopUpSource } from "@/widgets/savings-account-top-up-source/SavingsAccountTopUpSource";
import styles from "./SavingsAccountTopUpPage.module.css";

const SavingsAccountTopUpPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [method, setMethod] = useState<TopUpMethod>("card");
  const [amount, setAmount] = useState("1 000");

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button
          type="button"
          className={styles.back}
          onClick={() => navigate(-1)}
          aria-label={t("savingsTopUp.back")}
        >
          <span className={styles.backIcon} aria-hidden="true" />
        </button>
        <ProfileHeader />
      </div>
      <header className={styles.hero}>
        <div>
          <h1>{t("savingsTopUp.title")}</h1>
          <p>{t("savingsTopUp.description")}</p>
        </div>
        <CardBg />
      </header>
      <main className={styles.content}>
        <div className={styles.formColumn}>
          <SavingsAccountTopUpAccount />
          <SavingsAccountTopUpMethods method={method} onChange={setMethod} />
          <SavingsAccountTopUpAmount amount={amount} onChange={setAmount} />
          <SavingsAccountTopUpSource />
          <button
            type="button"
            className={styles.submit}
            onClick={() => setAmount(amount || "1 000")}
          >
            {t("savingsTopUp.submit")} <ArrowForward />
          </button>
        </div>
        <SavingsAccountTopUpInfo />
      </main>
    </div>
  );
};

export default SavingsAccountTopUpPage;
