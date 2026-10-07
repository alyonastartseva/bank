import React from "react";
import { Stack, Badge, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

interface InfoToKnowProps {
  title: string;
  description: string;
}

const InfoToKnow = ({ title, description }: InfoToKnowProps) => {
  return (
    <Stack 
      direction="row" 
      spacing="16px" 
      alignItems="center" 
      sx={{
        width: "100%",
        backgroundColor: "var(--color-item-bg)",
        border: "1px solid var(--color-border-primary)",
        borderRadius: "var(--radius-md)",
        padding: { xs: "16px", md: "24px 32px" },
        boxSizing: "border-box",
      }}
    >
      <Badge
        sx={{
          width: "54px",
          height: "54px",
          backgroundColor: "var(--color-primary)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <InfoOutlinedIcon 
          sx={{ 
            width: "25px", 
            height: "25px", 
            color: "#ffffff" 
          }} 
          aria-hidden="true" 
        />
      </Badge>

      <Stack spacing="4px" alignItems="flex-start">
        <Typography
          sx={{
            fontSize: "var(--font-sm)",
            fontWeight: "600",
            color: "var(--color-text-primary)",
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            color: "var(--color-text-muted)",
            fontSize: "var(--font-sm)",
            lineHeight: 1.4,
            textAlign: "left",
          }}
        >
          {description}
        </Typography>
      </Stack>
    </Stack>
  );
};

export default InfoToKnow;