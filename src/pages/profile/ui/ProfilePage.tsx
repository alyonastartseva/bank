import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "@/shared/hooks/hooksReducer";
import { useNavigate } from "react-router-dom";
import { useMediaQuery, useTheme, CircularProgress } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import PaymentIcon from "@mui/icons-material/Payment";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { AppRoutes } from "../../../shared/config/routes";
import { useGetUserQuery } from "../../../entities/user/api/user-api";
import styles from "./ProfilePage.module.css";
import { useTranslation } from "react-i18next";

const mockUser = {
  fullName: " Your name is not defined",
  role: "Your role is not defined",
  avatar: "https://i.pravatar.cc/70?u=1",
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const userId = useAppSelector((state) => state.bank.user.id);

  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  // Массив пунктов меню с переведёнными лейблами (теперь внутри компонента)
  const menuItems = [
    {
      id: 1,
      label: t("profile.menu.personalInfo"),
      icon: AccountCircleOutlinedIcon,
      path: AppRoutes.EDIT_PROFILE,
    },
    {
      id: 2,
      label: t("profile.menu.paymentPrefs"),
      icon: PaymentIcon,
      path: "#",
    },
    {
      id: 3,
      label: t("profile.menu.banksCards"),
      icon: CreditCardIcon,
      path: "#",
    },
    {
      id: 4,
      label: t("profile.menu.notifications"),
      icon: NotificationsNoneOutlinedIcon,
      path: "#",
    },
    {
      id: 5,
      label: t("profile.menu.messageCenter"),
      icon: TextsmsOutlinedIcon,
      path: "#",
    },
    {
      id: 6,
      label: t("profile.menu.address"),
      icon: LocationOnOutlinedIcon,
      path: "#",
    },
    {
      id: 7,
      label: t("profile.menu.settings"),
      icon: SettingsOutlinedIcon,
      path: "#",
    },
  ];

  const { data: user, isLoading, isError,} = useGetUserQuery(
  typeof userId === "number" && Number.isSafeInteger(userId) && userId > 0
    ? userId
    : skipToken
);

  if (isLoading) {
    return (
      <div className={styles.loader}>
        <CircularProgress />
      </div>
    );
  }

  if (userId === "") {
    return <p>Не удалось определить текущего пользователя. Войдите заново.</p>;
  }

  if (isError) {
    return <p>Не удалось загрузить профиль. Попробуйте обновить страницу.</p>;
  }

  const displayName = user?.fullName || mockUser.fullName;
  const displayRole = user?.role || mockUser.role;
  const displayAvatar = mockUser.avatar;

  return (
    <div className={`${styles.profile} ${isDesktop ? styles.profileDesktop : ""}`}>
      <div className={`${styles.user} ${isDesktop ? styles.userDesktop : ""}`}>
        <div className={`${styles.avatar} ${isDesktop ? styles.avatarDesktop : ""}`}>
          <img src={displayAvatar} alt={displayName} />
        </div>
        <div className={styles.info}>
          <h2 className={`${styles.name} ${isDesktop ? styles.nameDesktop : ""}`}>
            {displayName}
          </h2>
          <p className={styles.role}>{displayRole}</p>
        </div>
      </div>

      <nav className={styles.menu}>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              className={styles.menuItem}
              onClick={() => navigate(item.path)}
            >
              <div className={isDesktop ? styles.iconCircle : ""}>
                <IconComponent
                  className={`${styles.menuIcon} ${isDesktop ? styles.menuIconDesktop : ""}`}
                />
              </div>
              <span className={styles.menuLabel}>{item.label}</span>
              <span className={styles.menuArrow}>›</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default ProfilePage;
