import React from "react";
import { Stack } from "@mui/system";
import { Badge, Box } from "@mui/material";
import Typography from "@mui/material/Typography";

interface IInternalTransferStageProps {
  children: React.ReactNode;
  stage: number;
  stageTitle: string;
  stageSubtitle?: string;
}

const InternalTransferStage = ({
  children,
  stage,
  stageTitle,
  stageSubtitle,
}: IInternalTransferStageProps) => {
  return (
    <Stack sx={{ gap: "12px" }}>
      <Stack direction={"row"} spacing={"10px"} sx={{ alignItems: "center" }}>
        <Badge
          sx={{
            width: "32px",
            height: "32px",
            backgroundColor: "var(--color-item-bg)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {stage}
        </Badge>
        <Typography
          sx={{ fontSize: "var(--font-md)", color: "var(--color-text-primary)" }}
        >
          {stageTitle}{" "}
          <span style={{ color: "var(--color-text-muted)" }}>{stageSubtitle}</span>
        </Typography>
      </Stack>
      <Box sx={{ paddingLeft: "32px" }}>{children}</Box>
    </Stack>
  );
};

export default InternalTransferStage;
