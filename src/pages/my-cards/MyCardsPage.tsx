import CardComponent from "@/widgets/card/CardComponent";
import { Box, useTheme, useMediaQuery, Alert, CircularProgress } from "@mui/material";
import { DecorativeEllipse } from "@/shared/ui/decorative-ellipse/DecorativeEllipse";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import styles from "./MyCardsPage.module.css";
import { useGetMyCardsQuery } from "@/entities/card/api/card-api";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useTranslation } from "react-i18next";
import { AppRoutes } from "@/shared/config/routes";
import { generatePath, Link as RouterLink, useNavigate } from "react-router-dom";
import { mapCardToUi } from "@/entities/card/model/adapters";
import { cardsMock } from "@/entities/card/model/mocks";

const MyCardsPage = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
  const navigate = useNavigate();
  const { data: cardsResponse, isLoading, isError } = useGetMyCardsQuery();
  const apiCards = cardsResponse?.content ?? [];
  const shouldUseMock =
    import.meta.env.DEV && (isError || (!isLoading && apiCards.length === 0));
  const cards = shouldUseMock ? cardsMock : apiCards;
  const canRenderCards = !isLoading && (!isError || shouldUseMock);

  const handleAddCard = () => {
    navigate(AppRoutes.ADD_NEW_CARD);
  };

  return (
    <Box className={layoutStyles.page}>
      {!isDesktop ? <DecorativeEllipse /> : ""}
      <Box className={layoutStyles.container}>
        <div className={layoutStyles.stack}>
          <Box className={isDesktop ? styles.cardWrapperDesktop : styles.cardWrapper}>
            {isLoading && !shouldUseMock && <CircularProgress />}
            {isError && !shouldUseMock && (
              <Alert severity="error">{t("cards.loadError")}</Alert>
            )}
            {canRenderCards && cards.length === 0 && (
              <Alert severity="info">{t("cards.empty")}</Alert>
            )}
            {canRenderCards &&
              cards.map((card) => (
                <RouterLink
                  key={card.cardId}
                  to={generatePath(AppRoutes.CARD, { cardId: card.cardId })}
                  className={styles.cardLink}
                  aria-label={t("myCards.openCardDetails")}
                >
                  <CardComponent
                    card={mapCardToUi(card)}
                    variant={isDesktop ? "desktop" : "default"}
                  />
                </RouterLink>
              ))}
            <button
              type="button"
              className={styles.addCardButton}
              onClick={handleAddCard}
            >
              <AddRoundedIcon aria-hidden="false" />
              <span>{t("addNewCard.addButton")}</span>
            </button>
          </Box>
        </div>
      </Box>
    </Box>
  );
};

export default MyCardsPage;
