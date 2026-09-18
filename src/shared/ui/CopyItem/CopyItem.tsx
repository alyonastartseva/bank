import React from "react";
import Typography from "@mui/material/Typography";
import { Button, Stack, Tooltip } from "@mui/material";
import { ContentCopy } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

interface ICopyItemProps {
  title: string;
  value: string;
  copyValue?: string;
}

const CopyItem = ({ title, value, copyValue }: ICopyItemProps) => {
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

  return (
    <Stack>
      <Typography sx={{ color: "var(--color-text-muted)", fontSize: "var(--font-xs)" }}>
        {title}
      </Typography>
      <Tooltip title={!copied ? t("copy") : t("copied")}>
        <Button
          sx={{
            color: "var(--color-text-muted)",
            gap: "12px",
            pl: 0,
            justifyContent: "space-between",
          }}
          variant={"text"}
          endIcon={<ContentCopy />}
          onClick={copyHandler}
        >
          {value}
        </Button>
      </Tooltip>
    </Stack>
  );
};

export default CopyItem;
