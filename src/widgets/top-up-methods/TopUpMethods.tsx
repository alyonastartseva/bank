import {
  Avatar,
  Box,
  Divider,
  List,
  ListItemAvatar,
  ListItemButton,
} from "@mui/material";

import {
  CreditCard,
  AccountBalance,
  LocalAtm,
  CurrencyExchange,
  ChevronRightOutlined,
} from "@mui/icons-material";

import { Fragment, useMemo } from "react";
import styles from "./TopUpMethods.module.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
type TopUpMethod = {
  id: string;
  icon: React.ReactNode;
  primary: string;
  secondary: string;
  avatarClass: string;
  path: string;
};
export const TopUpMethods = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const topUpMethods: TopUpMethod[] = useMemo(
    () => [
      {
        id: "fromCard",
        icon: <CreditCard />,
        primary: t("topUp.methods.fromCard.primary"),
        secondary: t("topUp.methods.fromCard.secondary"),
        avatarClass: styles.blueAvatar,
        path: "#",
      },
      {
        id: "fromBankAccount",
        icon: <AccountBalance />,
        primary: t("topUp.methods.fromBankAccount.primary"),
        secondary: t("topUp.methods.fromBankAccount.secondary"),
        avatarClass: styles.greenAvatar,
        path: "#",
      },
      {
        id: "cashAtAtm",
        icon: <LocalAtm />,
        primary: t("topUp.methods.cashAtAtm.primary"),
        secondary: t("topUp.methods.cashAtAtm.secondary"),
        avatarClass: styles.purpleAvatar,
        path: "#",
      },
      {
        id: "fromAnotherBank",
        icon: <CurrencyExchange />,
        primary: t("topUp.methods.fromAnotherBank.primary"),
        secondary: t("topUp.methods.fromAnotherBank.secondary"),
        avatarClass: styles.orangeAvatar,
        path: "#",
      },
    ],
    [t]
  );

  const handleClick = (path: string) => {
    if (!path || path === "#") return;
    navigate(path);
  };

  return (
    <Box className={styles.wrapper}>
      <p className={styles.title}>{t("topUp.methods.title")}</p>
      <Box className={styles.topUpMethodsWrapper}>
        <List className={styles.topUpList}>
          {topUpMethods.map((item, index) => (
            <Fragment key={item.id}>
              <ListItemButton
                className={styles.listItem}
                onClick={() => handleClick(item.path)}
              >
                <ListItemAvatar>
                  <Avatar className={item.avatarClass}>{item.icon}</Avatar>
                </ListItemAvatar>
                <div className={styles.listItemText}>
                  <p className={styles.primary}>{item.primary}</p>
                  <p className={styles.secondary}>{item.secondary}</p>
                </div>

                <ChevronRightOutlined className={styles.chevron} />
              </ListItemButton>

              {index !== topUpMethods.length - 1 && (
                <Divider className={styles.divider} />
              )}
            </Fragment>
          ))}
        </List>
      </Box>
    </Box>
  );
};
