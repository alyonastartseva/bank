import React from "react";
import { Stack } from "@mui/material";
import CardManagementSwitches from "@/widgets/CardManagementSwitches/CardManagementSwitches.tsx";
import CardInfo from "@/widgets/CardInfo/CardInfo.tsx";
import { useOutletContext } from "react-router-dom";
import type { Card } from "@/entities/card/model/types.ts";

const CardManagementPage = () => {
  const cardData = useOutletContext<Card>();

  return (
    <>
      <Stack sx={{ gap: "28px" }}>
        <CardManagementSwitches />
        <CardInfo card={cardData} />
      </Stack>
    </>
  );
};

export default CardManagementPage;
