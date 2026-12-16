import { useEffect, useRef, useState } from "react";
import {
  AccountBalanceWalletOutlined,
  Add,
  ArrowBack,
  ArrowForward,
  CalendarMonthOutlined,
  CheckCircleOutlined,
  AttachMoney,
  DescriptionOutlined,
  InfoOutlined,
  Percent,
} from "@mui/icons-material";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { CardBg } from "@/widgets/card/CardBg";
import { SavingsAccountChart } from "@/widgets/savings-account-chart/SavingsAccountChart";
import type { SavingsAccountPeriod } from "@/widgets/savings-account-chart/SavingsAccountChart";
import { SavingsAccountDetails } from "@/widgets/savings-account-details/SavingsAccountDetails";
import type { SavingsAccountDetail } from "@/widgets/savings-account-details/SavingsAccountDetails";
import { SavingsAccountOperations } from "@/widgets/savings-account-operations/SavingsAccountOperations";
import { operationsMock } from "@/widgets/savings-account-operations/mocks";
import { SavingsAccountSummary } from "@/widgets/savings-account-summary/SavingsAccountSummary";
import { AppRoutes } from "@/shared/config/routes";
import styles from "./SavingsAccountPage.module.css";

const SavingsAccountPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<SavingsAccountPeriod>("sixMonths");
  const [copied, setCopied] = useState(false);
  const copiedTimeout = useRef<number | null>(null);

  const details: SavingsAccountDetail[] = [
    {
      icon: <AccountBalanceWalletOutlined />,
      label: t("savingsAccountPage.details.accountNumber"),
      value: t("savingsAccountPage.account.number"),
      copy: true,
    },
    {
      icon: (
        <span className={styles.currencyIcon}>
          <AttachMoney />
        </span>
      ),
      label: t("savingsAccountPage.details.currency"),
      value: "USD",
    },
    {
      icon: <Percent />,
      label: t("savingsAccountPage.details.rate"),
      value: t("savingsAccountPage.account.rate"),
    },
    {
      icon: <CalendarMonthOutlined />,
      label: t("savingsAccountPage.details.openingDate"),
      value: "15.05.2025",
    },
    {
      icon: <CheckCircleOutlined />,
      label: t("savingsAccountPage.details.status"),
      value: t("savingsAccountPage.details.active"),
      success: true,
    },
  ];

  useEffect(
    () => () => {
      if (copiedTimeout.current !== null) window.clearTimeout(copiedTimeout.current);
    },
    []
  );

  const copyAccountNumber = async () => {
    if (navigator.clipboard) await navigator.clipboard.writeText("4721");
    setCopied(true);
    if (copiedTimeout.current !== null) window.clearTimeout(copiedTimeout.current);
    copiedTimeout.current = window.setTimeout(() => {
      setCopied(false);
      copiedTimeout.current = null;
    }, 1400);
  };

  return (
    <div className={styles.page}>
      <div className={styles.accountHeader}>
        <button
          type="button"
          className={styles.back}
          onClick={() => navigate(-1)}
          aria-label={t("savingsAccountPage.back")}
        >
          <ArrowBack />
        </button>
        <ProfileHeader />
      </div>
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <h1>{t("savingsAccountPage.title")}</h1>
          <p>{t("savingsAccountPage.description")}</p>
        </div>
        <div className={styles.heroVisual}>
          <CardBg />
        </div>
      </header>
      <nav className={styles.tabs} aria-label={t("savingsAccountPage.tabs.label")}>
        <button type="button" className={styles.activeTab}>
          <span>
            <DescriptionOutlined />
          </span>
          {t("savingsAccountPage.tabs.overview")}
        </button>
        <Link to={AppRoutes.TOP_UP_SAVINGS_ACCOUNT} className={styles.tabLink}>
          <span>
            <Add />
          </span>
          {t("savingsAccountPage.tabs.topUp")}
        </Link>
        <Link to={AppRoutes.SAVING_ACCOUNT_TERMS} className={styles.tabLink}>
          <span>
            <InfoOutlined />
          </span>
          {t("savingsAccountPage.tabs.terms")}
        </Link>
      </nav>
      <>
        <div className={styles.grid}>
          <SavingsAccountSummary
            onDetails={() => navigate(AppRoutes.SAVING_ACCOUNT_TERMS)}
          />
          <section className={styles.card}>
            <div className={styles.sectionHead}>
              <h2>{t("savingsAccountPage.chart.title")}</h2>
              <Select
                className={styles.periodSelect}
                value={period}
                onChange={(event) =>
                  setPeriod(event.target.value as SavingsAccountPeriod)
                }
                size="small"
                variant="outlined"
                inputProps={{ "aria-label": t("savingsAccountPage.chart.periodLabel") }}
              >
                <MenuItem value="sixMonths">
                  {t("savingsAccountPage.chart.sixMonths")}
                </MenuItem>
                <MenuItem value="year">{t("savingsAccountPage.chart.year")}</MenuItem>
              </Select>
            </div>
            <SavingsAccountChart period={period} />
          </section>
          <SavingsAccountDetails
            details={details}
            copied={copied}
            onCopy={copyAccountNumber}
          />
          <SavingsAccountOperations
            operations={operationsMock}
            onOpen={() => navigate(AppRoutes.TRANSACTION_HISTORY)}
          />
        </div>
        <Link to={AppRoutes.TOP_UP_SAVINGS_ACCOUNT} className={styles.primary}>
          {t("savingsAccountPage.actions.topUp")} <ArrowForward />
        </Link>
      </>
    </div>
  );
};

export default SavingsAccountPage;
