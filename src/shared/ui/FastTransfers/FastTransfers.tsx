import React from "react";
import { Badge, Box, Stack } from "@mui/material";
import { ElectricBolt } from "@mui/icons-material";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

const FastTransfers = () => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        p: "20px",
        border: "1px solid var(--color-border)",
        backgroundColor: "var(--color-bg)",
        borderRadius: "var(--radius-sm)",
        display: "flex",
        alignItems: "start",
        gap: "25px",
      }}
    >
      <Badge
        sx={{
          width: "42px",
          height: "42px",
          backgroundColor: "var(--color-item-bg)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ElectricBolt />
      </Badge>
      <Stack>
        <Typography
          sx={{ fontSize: "var(--font-md)", color: "var(--color-text-primary)" }}
        >
          {t("a2a.fastTransfers.title")}
        </Typography>
        <Typography sx={{ color: "var(--color-text-muted)" }}>
          {t("a2a.fastTransfers.subtitle")}
        </Typography>
      </Stack>
    </Box>
  );
};

export default FastTransfers;
