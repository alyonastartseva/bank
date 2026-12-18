import React from "react";
import Typography from "@mui/material/Typography";
import { Button, Stack, Tooltip } from "@mui/material";
import { ContentCopy } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

interface ICopyItemProps {
  title?: string;
  value: string;
  copyValue?: string;
  variant?: "default" | "inline";
}

const CopyItem = ({ title, value, copyValue, variant = "default" }: ICopyItemProps) => {
  const [copied, setCopied] = React.useState<boolean>(false);
  const { t } = useTranslation();

  const copyHandler = async () => {
    try {
      await navigator.clipboard.writeText(copyValue || value);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1000);
    } catch (err) {
      console.error(err);
    }
  };

  const copyButton = (
    <Tooltip title={!copied ? t("copy") : t("copied")}>
      <Button
        aria-label={t("copy")}
        sx={
          variant === "inline"
            ? {
                color: "inherit",
                gap: "8px",
                p: 0,
                minWidth: 0,
                textTransform: "none",
                fontSize: "inherit",
                fontWeight: "inherit",
                justifyContent: "flex-end",
              }
            : {
                color: "var(--color-text-muted)",
                gap: "12px",
                pl: 0,
                justifyContent: "space-between",
              }
        }
        variant={"text"}
        endIcon={<ContentCopy />}
        onClick={copyHandler}
      >
        {value}
      </Button>
    </Tooltip>
  );

  if (variant === "inline") {
    return copyButton;
  }

  return (
    <Stack>
      {title && (
        <Typography sx={{ color: "var(--color-text-muted)", fontSize: "var(--font-xs)" }}>
          {title}
        </Typography>
      )}
      {copyButton}
    </Stack>
  );
};

export default CopyItem;
