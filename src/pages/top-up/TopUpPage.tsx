import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { Container, Box } from "@mui/material";
import styles from "./TopUpPage.module.css";
import { TopUpCardSwiper } from "@/widgets/top-up-card-swiper/TopUpCardSwiper";
import { TopUpMethods } from "@/widgets/top-up-methods/TopUpMethods";
import { TopUpAmount } from "@/widgets/top-up-amount/TopUpAmount";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import type { CurrencyCode } from "@/entities/currency";

const TopUpPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>("USD");

  return (
    <Container className={styles.pageContainer}>
      <ProfileHeader />

      <Box className={styles.content}>
        <Box className={styles.heading}>
          <h2 className={styles.topupTitle}>{t("topUp.title")}</h2>
          <p className={styles.text}>{t("topUp.subtitle")}</p>
        </Box>
        <Box className={styles.swiperContainer}>
          <p>{t("topUp.selectCard")}</p>
          <TopUpCardSwiper />
        </Box>

        <Box className={styles.topUpSettings}>
          <TopUpMethods />
          <TopUpAmount
            currency={selectedCurrency}
            onCurrencyChange={setSelectedCurrency}
          />
        </Box>

        <button className={styles.continueBtn} onClick={() => navigate("/")}>
          {t("topUp.continue")}
        </button>
      </Box>
    </Container>
  );
};
export default TopUpPage;
