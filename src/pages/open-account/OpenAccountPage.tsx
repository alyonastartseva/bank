import { useNavigate } from "react-router-dom";
import { Box, IconButton, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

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
    icon: <AccountBalanceWalletIcon sx={{ color: "#2B5BF4" }} />,
    bgColor: "rgba(43, 91, 244, 0.15)",
    isActive: true,
  },
  {
    id: "cumulative",
    title: "Накопительный счет",
    description: "Копите с выгодной ставкой и получайте доход",
    icon: <SavingsIcon sx={{ color: "#9747FF" }} />,
    bgColor: "rgba(151, 71, 255, 0.15)",
  },
  {
    id: "deposit",
    title: "Вклад",
    description: "Разместите средства на выгодных условиях",
    icon: <AccountBalanceIcon sx={{ color: "#27AE60" }} />,
    bgColor: "rgba(39, 174, 96, 0.15)",
  },
  {
    id: "currency",
    title: "Валютный счет",
    description: "Для операций в иностранной валюте и хранения средств",
    icon: <CurrencyExchangeIcon sx={{ color: "#F2994A" }} />,
    bgColor: "rgba(242, 153, 74, 0.15)",
  },
  {
    id: "business",
    title: "Счет для бизнеса",
    description: "Удобное управление финансами вашего бизнеса",
    icon: <BusinessCenterIcon sx={{ color: "#9747FF" }} />,
    bgColor: "rgba(151, 71, 255, 0.15)",
  },
];

const advantages = [
  {
    title: "Надежно",
    description: "Современные технологии защиты ваших средств",
    icon: <ShieldOutlinedIcon sx={{ color: "#2B5BF4" }} />,
  },
  {
    title: "Быстро",
    description: "Открытие счета — всего несколько минут",
    icon: <FlashOnOutlinedIcon sx={{ color: "#2B5BF4" }} />,
  },
  {
    title: "Удобно",
    description: "Управляйте счетами в приложении и веб-версии",
    icon: <LockOutlinedIcon sx={{ color: "#2B5BF4" }} />,
  },
];

export default function OpenAccountPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div className={styles.pageContainer}>
      <Box className={layoutStyles.stack || ""}>
        <Box className={styles.pageHeader}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{ width: 42, height: 42, backgroundColor: "var(--color-item-bg)" }}
          >
            <ArrowBackIcon
              sx={{ fill: "var(--color-text-primary)", width: 20, height: 20 }}
            />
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
          <Box className={styles.accountsList}>
            {accountOptions.map((acc) => (
              <Box
                key={acc.id}
                className={`${styles.accountCard} ${acc.isActive ? styles.active : ""}`}
                onClick={() => console.log("Выбран счет:", acc.id)}
              >
                <Box className={styles.iconWrapper} sx={{ backgroundColor: acc.bgColor }}>
                  {acc.icon}
                </Box>
                <Box className={styles.cardText}>
                  <h3 className={styles.cardTitle}>{acc.title}</h3>
                  <p className={styles.cardDesc}>{acc.description}</p>
                </Box>
                <ChevronRightIcon sx={{ color: "var(--color-text-secondary)" }} />
              </Box>
            ))}
          </Box>

          {isDesktop && (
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
          )}
        </Box>
      </Box>
    </div>
  );
}

function SupportCard() {
  return (
    <Box className={styles.supportCard}>
      <Box className={styles.advantageItem}>
        <InfoOutlinedIcon sx={{ color: "#2B5BF4" }} />
        <Box>
          <h4 className={styles.advantageTitle}>Остались вопросы?</h4>
          <p className={styles.cardDesc} style={{ fontSize: "12px" }}>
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
