import React from "react";
import { ListItemButton, ListItemIcon, ListItemText, Switch } from "@mui/material";

interface IListItemSwitchProps {
  icon: React.ReactNode;
  primary: string;
  secondary: string;
  onClick: () => void;
  active: boolean;
}

const ListItemSwitch = ({
  icon,
  primary,
  secondary,
  active,
  onClick,
}: IListItemSwitchProps) => {
  return (
    <ListItemButton onClick={onClick}>
      <ListItemIcon sx={{ color: "var(--color-text-primary)" }}>{icon}</ListItemIcon>
      <ListItemText
        slotProps={{
          primary: {
            sx: { fontSize: "var(--font-sm)" },
          },
          secondary: {
            sx: {
              color: "var(--color-text-muted)",
              display: { xs: "none", md: "block" },
              fontSize: "var(--font-xs)",
            },
          },
        }}
        primary={primary}
        secondary={secondary}
      />
      <Switch edge="end" checked={active} />
    </ListItemButton>
  );
};

export default ListItemSwitch;
