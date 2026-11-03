import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";

import styles from "../../AccountOpeningSuccessPage.module.css";

interface CreatedAccount {
    accountNumber: string;
    balance: number;
    currency: string;
    accountType: "current";
    status: "active" | "blocked";
}

interface CreatedAccountCardProps {
    account: CreatedAccount;
}

export const CreatedAccountCard = ({ account }: CreatedAccountCardProps) => {
  const { t, i18n } = useTranslation();

  const formattedBalance = new Intl.NumberFormat(i18n.language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(account.balance);

  const accountDetails = [
    {
      id: "currency",
      icon: <MonetizationOnOutlinedIcon />,
      label: t("accountOpeningSuccess.currency"),
      value: account.currency,
    },
    {
      id: "accountType",
      icon: <DescriptionOutlinedIcon />,
      label: t("accountOpeningSuccess.accountType"),
      value: t("accountOpeningSuccess.current"),
    },
    {
      id: "status",
      icon: <CheckCircleOutlineIcon />,
      label: t("accountOpeningSuccess.status"),
      value: t(
        account.status === "active"
          ? "accountOpeningSuccess.active"
          : "accountOpeningSuccess.blocked"
      ),
    },
  ];

  return (
    <Box
      component="section"
      className={styles.accountCard}
      aria-label={t("accountOpeningSuccess.accountDetails")}
    >
      <Box className={styles.accountMain}>
        <Box className={styles.accountIcon} aria-hidden="true">
          <AccountBalanceWalletOutlinedIcon />
        </Box>

        <Box className={styles.accountInfo}>
          <Typography component="h2" className={styles.accountName}>
            {t("accountOpeningSuccess.accountName")}
          </Typography>

          <Typography component="p" className={styles.accountNumber}>
            •••• {account.accountNumber.slice(-4)}
          </Typography>

          <Typography component="span" className={styles.available}>
            {t("accountOpeningSuccess.available")}
          </Typography>
        </Box>

        <Typography component="p" className={styles.accountBalance}>
          {formattedBalance} {account.currency}
        </Typography>
      </Box>

      <Box className={styles.accountDetails}>
        {accountDetails.map((detail) => (
          <Box className={styles.detailItem} key={detail.id}>
            <Box className={styles.detailIcon} aria-hidden="true">
              {detail.icon}
            </Box>

            <Box className={styles.detailInfo}>
              <Typography component="span" className={styles.detailLabel}>
                {detail.label}
              </Typography>

              <Typography component="span" className={styles.detailValue}>
                {detail.value}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};