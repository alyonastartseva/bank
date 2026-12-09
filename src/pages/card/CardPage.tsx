import { Alert, Box, CircularProgress, useMediaQuery } from "@mui/material";
import { Outlet, useParams } from "react-router-dom";
import { useGetCardByIdQuery } from "@/entities/card/api/card-api.ts";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import { mapCardToUi } from "@/entities/card/model/adapters";
import { cardsMock } from "@/entities/card/model/mocks";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import CardComponent from "@/widgets/card/CardComponent";
import styles from "./CardPage.module.css";

const CardPage = () => {
  const { cardId } = useParams<{ cardId: string }>();
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  const { data, isLoading, isError } = useGetCardByIdQuery(cardId ?? "", {
    skip: !cardId,
  });

  const fallbackCard =
    import.meta.env.DEV && cardId
      ? cardsMock.find((card) => card.cardId === cardId)
      : undefined;
  const card = data ?? fallbackCard;

  if (!cardId) {
    return <Alert severity="error">cardId required!</Alert>;
  }

  return (
    <Box className={layoutStyles.page}>
      <Box className={layoutStyles.container}>
        <div className={layoutStyles.stack}>
          {isLoading && !card && <CircularProgress />}
          {isError && !card && <Alert severity="error">{t("cards.loadError")}</Alert>}
          {!isLoading && !isError && !card && (
            <Alert severity="error">{t("cards.loadError")}</Alert>
          )}
          {card && (
            <>
              <Box className={styles.cardWrapper}>
                <CardComponent
                  card={mapCardToUi(card)}
                  variant={isDesktop ? "desktop" : "default"}
                />
              </Box>
              <Box className={styles.content}>
                <Outlet context={card} />
              </Box>
            </>
          )}
        </div>
      </Box>
    </Box>
  );
};

export default CardPage;
