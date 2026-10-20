import styles from "./Navigation.module.css";
import NfcIcon from "@mui/icons-material/Nfc";

import homeIcon from "@/shared/icons/home.svg";
import myCardsIcon from "@/shared/icons/myCards.svg";
import savingsIcon from "@/shared/icons/savings.svg";
import savingsActiveIcon from "@/shared/icons/savingsIsActive.svg";
import statisticsIcon from "@/shared/icons/statistics.svg";
import settingsIcon from "@/shared/icons/settings.svg";
import logoutIcon from "@/shared/icons/out.svg";
import AddIcon from "@mui/icons-material/Add";

import homeActiveIcon from "@/shared/icons/homeIsActive.svg";
import myCardsActiveIcon from "@/shared/icons/myCardsIsActive.svg";
import statisticsActiveIcon from "@/shared/icons/statisticsIsActive.svg";
import settingsActiveIcon from "@/shared/icons/settingsIsActive.svg";
import { AppRoutes } from "@/shared/config/routes";
import { NavigationLink } from "@/widgets/navigation/ui/NavigationLink.tsx";
import { useMediaQuery } from "@mui/material";
import useAuth from "@/shared/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

const useNavItems = () => {
  const { t } = useTranslation();

  return [
    {
      path: AppRoutes.HOME,
      label: t("home.title"),
      icon: homeIcon,
      activeIcon: homeActiveIcon,
    },
    {
      path: AppRoutes.MY_CARDS,
      label: t("myCards.title"),
      icon: myCardsIcon,
      activeIcon: myCardsActiveIcon,
    },
    {
      path: AppRoutes.ACCOUNTS,
      label: t("accountsPage.title"),
      icon: savingsIcon,
      activeIcon: savingsActiveIcon,
    },
    {
      path: AppRoutes.STATISTICS,
      label: t("statistics.title"),
      icon: statisticsIcon,
      activeIcon: statisticsActiveIcon,
    },
    {
      path: AppRoutes.SETTINGS,
      label: t("settings.title"),
      icon: settingsIcon,
      activeIcon: settingsActiveIcon,
    },
    {
      path: AppRoutes.INTERNAL_TRANSFER,
      label: t("a2a.title"),
      icon: myCardsIcon,
      activeIcon: myCardsActiveIcon,
    },
  ];
};

const useLogoutItem = () => {
  const { t } = useTranslation();

  const logoutItem = {
    path: AppRoutes.ONBOARDING,
    label: t("logout.title"),
    icon: logoutIcon,
    activeIcon: logoutIcon,
  };

  return logoutItem;
};

interface NavigationProps {
  variant?: "default" | "drawer";
}

export function Navigation({ variant = "default" }: NavigationProps) {
  const isDesktop = useMediaQuery("(min-width: 720px)");
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const isOpenAccountActive = pathname === AppRoutes.OPEN_ACCOUNT;

  const login = JSON.parse(String(localStorage.getItem("bank_user")));
  const { signOut } = useAuth(login);
  const navItems = useNavItems();
  const logoutItem = useLogoutItem();
  return (
    <nav
      className={`${styles.bottomNav} ${variant === "drawer" ? styles.drawerNav : ""}`}
    >
      <NfcIcon
        sx={{
          fontSize: 50,
        }}
        className={styles.logo}
      />
      <ul className={styles.navList}>
        {navItems.map((item) => (
          <li className={styles.navListItem} key={item.path}>
            <NavigationLink item={item} />
          </li>
        ))}
        {isDesktop && (
          <li>
            <button
              className={`${styles.openAccountBtn} ${isOpenAccountActive ? styles.openAccountActive : ""}`}
              onClick={() => navigate(AppRoutes.OPEN_ACCOUNT)}
            >
              <AddIcon sx={{ width: 28, height: 28 }} />
              <span className={styles.label}>{t("openAccount.title")}</span>
            </button>
          </li>
        )}
      </ul>
      {(isDesktop || variant === "drawer") && (
        <NavigationLink item={logoutItem} onLogout={signOut} />
      )}
    </nav>
  );
}
