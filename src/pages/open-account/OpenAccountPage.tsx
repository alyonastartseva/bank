import { useNavigate } from "react-router-dom";
import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import SavingsIcon from "@mui/icons-material/Savings";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import FlashOnOutlinedIcon from "@mui/icons-material/FlashOnOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { AppRoutes } from "@/shared/config/routes.ts";

import styles from "./OpenAccountPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

const accountOptions = [
  {
    id: "current",
    title: "accountOptions.current.title",
    description: "accountOptions.current.description",
    icon: <AccountBalanceWalletIcon className={styles.iconBlue} />,
    bgClass: styles.bgBlue,
    route: AppRoutes.OPEN_CURRENT_ACCOUNT,
  },
  {
    id: "cumulative",
    title: "accountOptions.cumulative.title",
    description: "accountOptions.cumulative.description",
    icon: <SavingsIcon className={styles.iconPurple} />,
    bgClass: styles.bgPurple,
  },
  {
    id: "deposit",
    title: "accountOptions.deposit.title",
    description: "accountOptions.deposit.description",
    icon: <AccountBalanceIcon className={styles.iconGreen} />,
    bgClass: styles.bgGreen,
  },
  {
    id: "currency",
    title: "accountOptions.currency.title",
    description: "accountOptions.currency.description",
    icon: <CurrencyExchangeIcon className={styles.iconOrange} />,
    bgClass: styles.bgOrange,
  },
  {
    id: "business",
    title: "accountOptions.business.title",
    description: "accountOptions.business.description",
    icon: <BusinessCenterIcon className={styles.iconPurple} />,
    bgClass: styles.bgPurple,
  },
];

const advantages = [
  {
    title: "advantages.reliable.title",
    description: "advantages.reliable.description",
    icon: <ShieldOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "advantages.fast.title",
    description: "advantages.fast.description",
    icon: <FlashOnOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "advantages.convenient.title",
    description: "advantages.convenient.description",
    icon: <LockOutlinedIcon className={styles.iconBlue} />,
  },
];

export default function OpenAccountPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedAccountId, setSelectedAccountId] = useState("current");

  const handleCardClick = (id: string) => {
    setSelectedAccountId(id);
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <Box className={styles.pageHeader}>
          <IconButton onClick={() => navigate(-1)} className={styles.backButton}>
            <ArrowBackIcon className={styles.arrowBackIcon} />
          </IconButton>

          <Box className={styles.titleBlock}>
            <h1 className={styles.pageTitle}>{t("openAccountPage.title")}</h1>
            <p className={styles.pageSubtitle}>{t("openAccountPage.subtitle")}</p>
          </Box>
        </Box>

        <Box className={styles.layoutGrid}>
          <Box component="ul" className={styles.accountsList}>
            {accountOptions.map((acc) => (
              <li key={acc.id} className={styles.listItem}>
                <Box
                  component="button"
                  type="button"
                  className={`${styles.accountCard} ${acc.id === selectedAccountId ? styles.active : styles.accountCard}`}
                  onClick={() => {
                    handleCardClick(acc.id);
                    if ("route" in acc && acc.route) navigate(acc.route);
                  }}
                >
                  <Box className={`${styles.iconWrapper} ${acc.bgClass}`}>{acc.icon}</Box>

                  <Box className={styles.cardText}>
                    <h3 className={styles.cardTitle}>{t(acc.title)}</h3>
                    <p className={styles.cardDesc}>{t(acc.description)}</p>
                  </Box>
                  <ChevronRightIcon className={styles.chevronIcon} />
                </Box>
              </li>
            ))}
          </Box>

          <Box className={styles.infoSidebar}>
            <Box className={styles.advantagesCard}>
              {advantages.map((adv) => (
                <Box key={adv.title} className={styles.advantageItem}>
                  {adv.icon}
                  <Box>
                    <h4 className={styles.advantageTitle}>{t(adv.title)}</h4>
                    <p className={styles.cardDesc}>{t(adv.description)}</p>
                  </Box>
                </Box>
              ))}
            </Box>

            <SupportCard />
          </Box>
        </Box>
      </Box>
    </div>
  );
}

function SupportCard() {
  const { t } = useTranslation();

  return (
    <Box className={styles.supportCard}>
      <Box className={styles.advantageItem}>
        <InfoOutlinedIcon className={styles.iconBlue} />
        <Box>
          <h4 className={styles.advantageTitle}>{t("supportCard.title")}</h4>
          <p className={`${styles.cardDesc} ${styles.smallText}`}>
            {t("supportCard.description")}
          </p>
          <div className={styles.supportLink}>
            {t("supportCard.linkText")} <ChevronRightIcon fontSize="small" />
          </div>
        </Box>
      </Box>
    </Box>
  );
}
