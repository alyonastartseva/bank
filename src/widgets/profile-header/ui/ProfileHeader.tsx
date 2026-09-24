import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Drawer } from "@mui/material";
import { Navigation } from "@/widgets/navigation/ui/Navigation";
import { useUser } from "@/shared/hooks/useUser";
import searchIcon from "@/shared/icons/search.svg";
import defaultAvatar from "@/shared/icons/avatar.svg";
import styles from "./ProfileHeader.module.css";
import { useTranslation } from "react-i18next";
import MenuIcon from "@mui/icons-material/Menu";

export const ProfileHeader = () => {
  const navigate = useNavigate();
  const { fullName } = useUser();
  const avatar = defaultAvatar;
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className={styles.container}>
      <div className={styles.userInfo}>
        <button className={styles.menuButton} onClick={() => setIsMenuOpen(true)}>
          <MenuIcon />
        </button>

        <Drawer anchor="left" open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
          <Navigation variant="drawer" />
        </Drawer>

        <img src={avatar} alt="Avatar" className={styles.avatar} />
        <div>
          <div className={styles.welcomeText}>{t("greetings")},</div>
          <div className={styles.userName}>{fullName}</div>
        </div>
      </div>
      <button className={styles.searchButton} onClick={() => navigate("/search")}>
        <img src={searchIcon} alt="Search" className={styles.searchIcon} />
      </button>
    </div>
  );
};
