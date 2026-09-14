import React from "react";
import { Stack, useMediaQuery, useTheme } from "@mui/material";
import Typography from "@mui/material/Typography";
import ListDivider from "@/shared/ui/ListDivider/ListDivider.tsx";
import type { Card } from "@/entities/card/model/types.ts";
import CopyItem from "@/shared/ui/CopyItem/CopyItem.tsx";
import HiddenItem from "@/shared/ui/HiddenItem/HiddenItem.tsx";
import ActionItem from "@/shared/ui/ActionItem/ActionItem.tsx";

interface ICardInfoProps {
  card: Card;
}

const CardInfo = ({ card }: ICardInfoProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Stack
      sx={{
        bgcolor: "var(--color-item-bg)",
        borderRadius: "var(--radius-md)",
        p: "16px",
      }}

      gap={"12px"}
    >
      <Typography sx={{ color: "var(--color-text-primary)", fontSize: "var(--font-md)" }}>
        Информация по карте
      </Typography>
      <Stack
        direction={{ xs: "column", md: "row" }}
        divider={
          <ListDivider orientation={isMobile ? "horizontal" : "vertical"} flexItem />
        }
        spacing={2}
      >
        <CopyItem title={"Номер карты"} value={card.maskedPan} />
        <HiddenItem title={"CVC/CVV"} value={card.cvv || "322"} />
        <CopyItem
          title={"Срок действия"}
          value={`${card.expiryMonth}/${card.expiryYear}`}
        />
        <ActionItem title={"Адрес для выставления счета"} value={"Не указано"} />
      </Stack>
    </Stack>
  );
};

export default CardInfo;
