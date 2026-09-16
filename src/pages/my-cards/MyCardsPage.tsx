import CardComponent from "@/widgets/card/CardComponent";
import {
  BottomNavigation,
  Box,
  useTheme,
  useMediaQuery,
  Alert,
  CircularProgress,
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
import CardSettings from "@/widgets/CardSettings/CardSettings.tsx";
import { CardLimits } from "@/widgets/card-limits/CardLimits";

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
              <AddRoundedIcon aria-hidden="true" />

              <span>{t("addNewCard.addButton")}</span>
            </button>
          </Box>

          <RecentTransactions limit={3} />
          <MonthlyLimit />
          <CardLimits currency = {accounts[0]?.currency}/>
          <CardSettings/>
          <BottomNavigation />
        </div>
      </Box>
    </Box>
  );
};

export default MyCardsPage;
