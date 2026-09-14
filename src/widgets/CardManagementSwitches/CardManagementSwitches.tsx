import React from "react";
import { List } from "@mui/material";
import {
  Contactless,
  LanguageOutlined,
  LocalAtmOutlined,
  VerifiedUserOutlined,
} from "@mui/icons-material";
import ListItemSwitch from "@/shared/ui/ListItemSwitch/ListItemSwitch.tsx";
import ListDivider from "@/shared/ui/ListDivider/ListDivider.tsx";
import { useTranslation } from "react-i18next";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

const CardManagementSwitches = () => {
  const { t } = useTranslation();

  const [switches, setSwitches] = React.useState(() => [
    {
      switchUUID: crypto.randomUUID(),
      icon: <Contactless />,
      primary: t("CardManagementSwitches.contactless.primary"),
      secondary: t("CardManagementSwitches.contactless.secondary"),
      active: false,
    },
    {
      switchUUID: crypto.randomUUID(),
      icon: <LanguageOutlined />,
      primary: t("CardManagementSwitches.internetShopping.primary"),
      secondary: t("CardManagementSwitches.internetShopping.secondary"),
      active: false,
    },
    {
      switchUUID: crypto.randomUUID(),
      icon: <LocalAtmOutlined />,
      primary: t("CardManagementSwitches.atm.primary"),
      secondary: t("CardManagementSwitches.atm.secondary"),
      active: false,
    },
    {
      switchUUID: crypto.randomUUID(),
      icon: <VerifiedUserOutlined />,
      primary: t("CardManagementSwitches.secure.primary"),
      secondary: t("CardManagementSwitches.secure.secondary"),
      active: false,
    },
    {
      switchUUID: crypto.randomUUID(),
      icon: <NotificationsNoneOutlinedIcon />,
      primary: t("CardManagementSwitches.notification.primary"),
      secondary: t("CardManagementSwitches.notification.secondary"),
      active: false,
    },
  ]);

  return (
    <List sx={{ bgcolor: "var(--color-item-bg)", borderRadius: "var(--radius-md)" }}>
      {switches.map((item, index) => (
        <React.Fragment key={item.switchUUID}>
          <ListItemSwitch
            icon={item.icon}
            primary={item.primary}
            secondary={item.secondary}
            active={item.active}
            onClick={() => {
              setSwitches((prev) =>
                prev.map((prevItem) =>
                  prevItem.switchUUID === item.switchUUID
                    ? { ...prevItem, active: !prevItem.active }
                    : prevItem
                )
              );
            }}
          />
          {index !== switches.length - 1 && <ListDivider />}
        </React.Fragment>
      ))}
    </List>
  );
};

export default CardManagementSwitches;
