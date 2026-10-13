import CardComponent from "@/widgets/card/CardComponent";
import {
  BottomNavigation,
  Box,
  useTheme,
  useMediaQuery,
  Alert,
  CircularProgress,
  Button,
  Stack,
} from "@mui/material";
import { cardMock } from "@/widgets/card/cardMock";
import { MonthlyLimit } from "@/widgets/monthly-limit";
import { RecentTransactions } from "@/widgets/transaction-list/RecentTransactions";
import { DecorativeEllipse } from "@/shared/ui/decorative-ellipse/DecorativeEllipse";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import styles from "./MyCardsPage.module.css";
import { useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AppRoutes } from "@/shared/config/routes";
import { CardLimits } from "@/widgets/card-limits/CardLimits";
import { useGetCardsByUserIdQuery } from "@/entities/card/api/card-api.ts";
import Typography from "@mui/material/Typography";
import { TransactionLatest } from "@/widgets/transaction-latest";
import CardSettings from "@/widgets/CardSettings/CardSettings";

const MyCardsPage = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  const navigate = useNavigate();

  const {
    data: accountsResponse,
    isLoading: isAccountsLoading,
    isError: isAccountsError,
  } = useGetMyAccountsQuery();

  const {
    data: userCardsResponse,
    isLoading: isUserCardsLoading,
    isError: isUserCardsError,
  } = useGetCardsByUserIdQuery();

  const accounts = accountsResponse?.content ?? [];

  const handleAddCard = () => {
    navigate(AppRoutes.ADD_NEW_CARD);
  };

  return (
    <Box className={layoutStyles.page}>
      {!isDesktop ? <DecorativeEllipse /> : ""}

      <Box className={layoutStyles.container}>
        <div className={layoutStyles.stack}>
          <Box className={isDesktop ? styles.cardWrapperDesktop : styles.cardWrapper}>
            {isAccountsLoading && <CircularProgress />}
            {isAccountsError && <Alert severity="error">{t("accounts.loadError")}</Alert>}
            {!isAccountsLoading && !isAccountsError && accounts.length === 0 && (
              <Alert severity="info">{t("accounts.empty")}</Alert>
            )}
            {!isAccountsLoading && !isAccountsError && accounts.length > 0 && (
              <CardComponent
                card={cardMock}
                variant={isDesktop ? "desktop" : "default"}
              />
            )}

            <button
              type="button"
              className={styles.addCardButton}
              onClick={handleAddCard}
            >
              <AddRoundedIcon aria-hidden="false" />

              <span>{t("addNewCard.addButton")}</span>
            </button>
          </Box>

          {/* !!! DELETE THAT AFTER USER CARDS TESTS !!! */}
          <Box>
            <Typography>
              Это тестовый блок, который существует лишь для наглядности списка карт
              пользователя, и теста маршрутизации "/card/:cardId/card-management"
            </Typography>
            {isUserCardsLoading && <CircularProgress />}
            {isUserCardsError && (
              <Alert severity="error">
                something wrong with fetching cards by user id
              </Alert>
            )}
            {userCardsResponse?.content && (
              <>
                <code>{JSON.stringify(userCardsResponse.content, null, 2)}</code>
                <Stack>
                  {userCardsResponse.content.map(({ cardId }) => (
                    <Button
                      key={cardId}
                      onClick={() => navigate(`/card/${cardId}/card-management`)}
                    >
                      {cardId}
                    </Button>
                  ))}
                </Stack>
              </>
            )}
          </Box>

          <TransactionLatest />
          <RecentTransactions limit={3} />
          <MonthlyLimit />
          <CardLimits currency={accounts[0]?.currency} />
          <CardSettings />
          <CardSettings />
          <BottomNavigation />
        </div>
      </Box>
    </Box>
  );
};

export default MyCardsPage;
