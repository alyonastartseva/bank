import { useNavigate } from "react-router-dom";
import { Box, IconButton } from "@mui/material";
import { useState } from "react";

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

import styles from "./OpenAccountPage.module.css";
import layoutStyles from "@/shared/styles/pageLayout.module.css";

const accountOptions = [
  {
    id: "current",
    title: "Текущий счет",
    description: "Для повседневных операций: платежи, переводы, покупки",
    icon: <AccountBalanceWalletIcon className={styles.iconBlue} />,
    bgClass: styles.bgBlue,
  },
  {
    id: "cumulative",
    title: "Накопительный счет",
    description: "Копите с выгодной ставкой и получайте доход",
    icon: <SavingsIcon className={styles.iconPurple} />,
    bgClass: styles.bgPurple,
  },
  {
    id: "deposit",
    title: "Вклад",
    description: "Разместите средства на выгодных условиях",
    icon: <AccountBalanceIcon className={styles.iconGreen} />,
    bgClass: styles.bgGreen,
  },
  {
    id: "currency",
    title: "Валютный счет",
    description: "Для операций в иностранной валюте и хранения средств",
    icon: <CurrencyExchangeIcon className={styles.iconOrange} />,
    bgClass: styles.bgOrange,
  },
  {
    id: "business",
    title: "Счет для бизнеса",
    description: "Удобное управление финансами вашего бизнеса",
    icon: <BusinessCenterIcon className={styles.iconPurple} />,
    bgClass: styles.bgPurple,
  },
  {
    id: "support",
    title: "Остались вопросы?",
    description: "Наши специалисты помогут вам выбрать подходящий счет",
    icon: <InfoOutlinedIcon className={styles.iconBlue} />,
    bgClass: styles.bgBlue,
  },
];

const advantages = [
  {
    title: "Надежно",
    description: "Современные технологии защиты ваших средств",
    icon: <ShieldOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "Быстро",
    description: "Открытие счета — всего несколько минут",
    icon: <FlashOnOutlinedIcon className={styles.iconBlue} />,
  },
  {
    title: "Удобно",
    description: "Управляйте счетами в приложении и веб-версии",
    icon: <LockOutlinedIcon className={styles.iconBlue} />,
  },
];

export default function OpenAccountPage() {
  const navigate = useNavigate();
  const [selectedAccountId, setSelectedAccountId] = useState("current");

  const handleCardClick = (id: string) => {
    setSelectedAccountId(id);
    if (id === "support") {
      navigate("/support");
      console.log("Переход в поддержку: остались вопросы?");
    } else {
      console.log("Выбран счет:", id);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack}>
        <Box className={styles.pageHeader}>
          <IconButton onClick={() => navigate(-1)} className={styles.backButton}>
            <ArrowBackIcon className={styles.arrowBackIcon} />
          </IconButton>

          <Box className={styles.titleBlock}>
            <h1 className={styles.pageTitle}>Открыть счет</h1>
            <p className={styles.pageSubtitle}>
              Выберите подходящий тип счета и начните пользоваться
              <br />
              всеми возможностями нашего банка
            </p>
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
                    console.log("Выбран счет:", acc.id);
                  }}
                >
                  <Box className={`${styles.iconWrapper} ${acc.bgClass}`}>{acc.icon}</Box>

                  <Box className={styles.cardText}>
                    <h3 className={styles.cardTitle}>{acc.title}</h3>
                    <p className={styles.cardDesc}>{acc.description}</p>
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
                    <h4 className={styles.advantageTitle}>{adv.title}</h4>
                    <p className={styles.cardDesc}>{adv.description}</p>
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
  return (
    <Box className={styles.supportCard}>
      <Box className={styles.advantageItem}>
        <InfoOutlinedIcon className={styles.iconBlue} />
        <Box>
          <h4 className={styles.advantageTitle}>Остались вопросы?</h4>
          <p className={`${styles.cardDesc} ${styles.smallText}`}>
            Наши специалисты помогут вам выбрать подходящий счет
          </p>
          <div className={styles.supportLink}>
            Связаться с поддержкой <ChevronRightIcon fontSize="small" />
          </div>
        </Box>
      </Box>
    </Box>
  );
}
