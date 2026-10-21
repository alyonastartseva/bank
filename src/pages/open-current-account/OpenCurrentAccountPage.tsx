import { useNavigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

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

  const [gender, setGender] = useState<"male" | "female">("male");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const requestBody = {
        userId: "1",
        initialBalance: 0,
        currency: "RUB",
        accountType: "CHECKING",
      };

      const response = await fetch("/api/accounts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 201) {
        alert("Счет успешно создан");
        navigate(-1);
      } else if (response.status === 400) {
        alert("Ошибка валидации входных данных");
      } else if (response.status === 404) {
        alert("Пользователь не найден");
      } else if (response.status === 409) {
        alert("Конфликт: превышен лимит счетов");
      }
    } catch (error) {
      console.error("Сетевая ошибка:", error);
      alert("Не удалось связаться с сервером");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <PageHeader onBackClick={() => navigate(-1)} />

        <AccountStepper />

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
