import React from "react";
import Typography from "@mui/material/Typography";
import { Button, Stack } from "@mui/material";
import { ChevronRightOutlined } from "@mui/icons-material";

interface IActionItemProps {
  title: string;
  value: string;
  onClick?: () => void;
}

const ActionItem = ({ title, value, onClick }: IActionItemProps) => {
  return (
    <Stack>
      <Typography sx={{ color: "var(--color-text-muted)", fontSize: "var(--font-xs)" }}>
        {title}
      </Typography>
      <Button
        sx={{
          color: "var(--color-text-muted)",
          gap: "12px",
          pl: 0,
          textTransform: "none",
          justifyContent: "space-between",
        }}
        variant={"text"}
        endIcon={<ChevronRightOutlined />}
        onClick={onClick}
      >
        {value}
      </Button>
    </Stack>
  );
};

export default ActionItem;
