import CardComponent from "@/widgets/card/CardComponent";
import {
  BottomNavigation,
  Box,
  useTheme,
  useMediaQuery,
  Alert,
  CircularProgress,
} from "@mui/material";
import { MonthlyLimit } from "@/widgets/monthly-limit";
import { RecentTransactions } from "@/widgets/transaction-list/RecentTransactions";
import { DecorativeEllipse } from "@/shared/ui/decorative-ellipse/DecorativeEllipse";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import styles from "./MyCardsPage.module.css";
import { useGetMyCardsQuery } from "@/entities/card/api/card-api";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AppRoutes } from "@/shared/config/routes";
import { mapCardToUi } from "@/entities/card/model/adapters";

const MyCardsPage = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  const navigate = useNavigate();

  const { data: cardsResponse, isLoading, isError } = useGetMyCardsQuery();

  const cards = cardsResponse?.content ?? [];

  const handleAddCard = () => {
    navigate(AppRoutes.ADD_NEW_CARD);
  };

  return (
    <Box className={layoutStyles.page}>
      {!isDesktop ? <DecorativeEllipse /> : ""}

      <Box className={layoutStyles.container}>
        <div className={layoutStyles.stack}>
          <Box className={isDesktop ? styles.cardWrapperDesktop : styles.cardWrapper}>
            {isLoading && <CircularProgress />}
            {isError && <Alert severity="error">{t("cards.loadError")}</Alert>}
            {!isLoading && !isError && cards.length === 0 && (
              <Alert severity="info">{t("cards.empty")}</Alert>
            )}
            {!isLoading &&
              !isError &&
              cards.map((card) => (
                <CardComponent
                  key={card.cardId}
                  card={mapCardToUi(card)}
                  variant={isDesktop ? "desktop" : "default"}
                />
              ))}

            <button
              type="button"
              className={styles.addCardButton}
              onClick={handleAddCard}
            >
              <AddRoundedIcon aria-hidden="true" />

              <span>{t("addNewCard.addButton")}</span>
            </button>
          </Box>

          <RecentTransactions limit={3} />
          <MonthlyLimit />
          <BottomNavigation />
        </div>
      </Box>
    </Box>
  );
};

export default MyCardsPage;
