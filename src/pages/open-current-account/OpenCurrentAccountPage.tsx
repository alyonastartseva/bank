import { useNavigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useCreateAccountMutation } from "@/entities/account/api/account-api";
import { useAppSelector } from "@/shared/hooks/hooksReducer";

import { PageHeader } from "./components/PageHeader/PageHeader";
import { AccountStepper } from "./components/AccountStepper/AccountStepper";
import { AddressSection } from "./components/AddressSection/AddressSection";
import { AdvantagesSidebar } from "./components/AdvantagesSidebar/AdvantagesSidebar";
import { PersonalDataSection } from "./components/PersonalDataSection/PersonalDataSection";

import styles from "./OpenCurrentAccountPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

export default function OpenCurrentAccountPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const userId = useAppSelector((state) => state.bank.user.id);

  const [gender, setGender] = useState<"male" | "female">("male");

  const [createAccount, { isLoading }] = useCreateAccountMutation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!userId) {
      alert(t("openCurrentAccountPage.errors.userNotFound"));
      return;
    }

    const requestBody = {
      userId: String(userId),
      initialBalance: 0,
      currency: "RUB",
      accountType: "CHECKING",
    } as const;

    try {
      await createAccount(requestBody).unwrap();

      alert(t("openCurrentAccountPage.success"));
      navigate(-1);
    } catch (error: unknown) {
      console.error("Не удалось создать счет:", error);

      const serverError = error as { status?: number };

      if (serverError?.status === 400) {
        alert(t("openCurrentAccountPage.errors.validation"));
      } else if (serverError?.status === 404) {
        alert(t("openCurrentAccountPage.errors.userNotFound"));
      } else if (serverError?.status === 409) {
        alert(t("openCurrentAccountPage.errors.accountLimit"));
      } else {
        alert(t("openCurrentAccountPage.errors.serverUnavailable"));
      }
    }
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <PageHeader onBackClick={() => navigate(-1)} />

        <AccountStepper currentStep={0} />

        <Box className={styles.layoutGrid}>
          <Box component="form" onSubmit={handleSubmit} className={styles.formSection}>
            <Box className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t("openCurrentAccountPage.title")}</h2>
              <span className={styles.stepBadge}>
                {" "}
                {t("openCurrentAccountPage.stepBadge")}
              </span>
            </Box>

            <PersonalDataSection gender={gender} setGender={setGender} />

            <AddressSection />

            <button type="submit" className={styles.submitButton} disabled={isLoading}>
              {isLoading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <>
                  {t("openCurrentAccountPage.submitButton")}{" "}
                  <ArrowForwardIcon fontSize="small" />
                </>
              )}
            </button>
          </Box>

          <AdvantagesSidebar />
        </Box>
      </Box>
    </div>
  );
}
