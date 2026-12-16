import { Container, Box } from "@mui/material";
import styles from "./TopUpPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import { TopUpMethods } from "@/widgets/top-up-methods/TopUpMethods";
import { TopUpAmount } from "@/widgets/top-up-amount/TopUpAmount";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import type { CurrencyCode } from "@/entities/currency";
import { CardsSwiper } from "@/widgets/cards-swiper";
import { cardsMock } from "@/shared/constants/cardsMock";

const TopUpPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>("USD");

  return (
    <Container className={styles.pageContainer}>
      <Box className={styles.page}>
        <Box className={styles.heading}>
          <p className={styles.text}>{t("topUp.subtitle")}</p>
        </Box>
        <Box className={layoutStyles.stack}>
          <Box className={styles.swiperContainer}>
            <p>{t("topUp.selectCard")}</p>
            <CardsSwiper cards={cardsMock} />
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
      </Box>
    </Container>
  );
};
export default TopUpPage;
