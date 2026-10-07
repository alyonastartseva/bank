import React from "react";
import Typography from "@mui/material/Typography";
import { Button, Stack, Tooltip } from "@mui/material";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { VisibilityOutlined } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

interface IHiddenItemProps {
  title: string;
  value: string;
}

const HiddenItem = ({ title, value }: IHiddenItemProps) => {
  const [visibility, setVisibility] = React.useState<boolean>(false);
  const { t } = useTranslation();

  return (
    <Stack>
      <Typography sx={{ color: "var(--color-text-muted)", fontSize: "var(--font-xs)" }}>
        {title}
      </Typography>
      <Tooltip title={visibility ? t("hide") : t("show")}>
        <Button
          sx={{
            color: "var(--color-text-muted)",
            gap: "12px",
            pl: 0,
            justifyContent: "space-between",
          }}
          variant={"text"}
          endIcon={visibility ? <VisibilityOutlined /> : <VisibilityOffOutlinedIcon />}
          onClick={() => setVisibility((prev) => !prev)}
        >
          {visibility ? value : "***"}
        </Button>
      </Tooltip>
    </Stack>
  );
};

export default HiddenItem;
