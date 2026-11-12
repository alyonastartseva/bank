import React, { useState } from "react";
import {
  Avatar,
  Box,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Typography from "@mui/material/Typography";
import ListDivider from "@/shared/ui/ListDivider/ListDivider.tsx";
import type { Card } from "@/entities/card/model/types.ts";
import CopyItem from "@/shared/ui/CopyItem/CopyItem.tsx";
import HiddenItem from "@/shared/ui/HiddenItem/HiddenItem.tsx";
import ActionItem from "@/shared/ui/ActionItem/ActionItem.tsx";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { CreditCardOffOutlined, LockOpenOutlined } from "@mui/icons-material";
import { CloseCardModal } from "@/features/close-card/ui/CloseCardModal";
import { UnblockCardModal } from "@/features/unblock-card/ui/UnblockCardModal";

interface ICardInfoProps {
  card: Card;
}

const CardInfo = ({ card }: ICardInfoProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosedSuccess, setIsClosedSuccess] = useState(false);

  const [isUnblockModalOpen, setIsUnblockModalOpen] = useState(false);
  const [isUnblockedSuccess, setIsUnblockedSuccess] = useState(false);

  const handleSuccessClose = () => {
    setIsClosedSuccess(true);
    setTimeout(() => {
      navigate("/my-cards");
    }, 1500);
  };

  const handleSuccessUnblock = () => {
    setIsUnblockedSuccess(true);
    setTimeout(() => {
      navigate("/my-cards");
    }, 1500);
  };

  return (
    <>
      <Stack
        sx={{
          bgcolor: "var(--color-item-bg)",
          borderRadius: "var(--radius-md)",
          p: "16px",
          gap: "12px",
        }}
      >
        <Typography
          sx={{ color: "var(--color-text-primary)", fontSize: "var(--font-md)" }}
        >
          Информация по карте
        </Typography>
        <Stack
          direction={{ xs: "column", md: "row" }}
          divider={
            <ListDivider orientation={isMobile ? "horizontal" : "vertical"} flexItem />
          }
          spacing={2}
        >
          <CopyItem title={t("addNewCard.cardNumber")} value={card.maskedPan} />
          <HiddenItem title={"CVC/CVV"} value={"***"} />
          <CopyItem
            title={t("addNewCard.expiryDate")}
            value={`${card.expiryMonth}/${card.expiryYear}`}
          />
          <ActionItem title={t("billingAddress")} value={t("noBillingAddress")} />
        </Stack>
      </Stack>

      <Stack sx={{ gap: "12px", mt: 2 }}>
        {card.status === "BLOCKED" && !isUnblockedSuccess && (
          <Box sx={{ bgcolor: "var(--color-item-bg)", borderRadius: "var(--radius-md)" }}>
            <ListItemButton
              onClick={() => setIsUnblockModalOpen(true)}
              sx={{
                p: "14px 24px 14px 16px",
                borderRadius: "var(--radius-sm)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Stack direction="row" sx={{ flexGrow: 1, alignItems: "center" }}>
                <ListItemAvatar>
                  <Avatar
                    sx={{
                      bgcolor: "var(--color-default-bg)",
                      color: "var(--color-primary)",
                    }}
                  >
                    <LockOpenOutlined />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={t("infoCard.unblockCard.primary")}
                  secondary={t("infoCard.unblockCard.secondary")}
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: "var(--font-sm)",
                        color: "var(--color-text-primary)",
                        fontWeight: 500,
                      },
                    },
                    secondary: {
                      sx: { color: "var(--color-text-muted)", fontSize: "var(--font-xs)" },
                    },
                  }}
                />
              </Stack>
              <Box
                sx={{
                  width: "12px",
                  height: "12px",
                  flexShrink: 0,
                  WebkitMaskImage: 'url("/src/shared/icons/go-through.svg")',
                  maskImage: 'url("/src/shared/icons/go-through.svg")',
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  maskSize: "contain",
                  bgcolor: "var(--color-text-primary)",
                }}
              />
            </ListItemButton>
          </Box>
        )}

        <Box
          sx={{
            bgcolor: "var(--color-item-bg)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <ListItemButton
            onClick={() => setIsModalOpen(true)}
            disabled={isClosedSuccess || card.status === "CLOSED"}
            sx={{
              p: "14px 24px 14px 16px",
              borderRadius: "var(--radius-sm)",
              "&.Mui-disabled": { opacity: 0.6 },
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Stack direction={{ xs: "row" }} sx={{ flexGrow: 1, alignItems: "center" }}>
              <ListItemAvatar>
                <Avatar
                  sx={{
                    bgcolor: "var(--color-default-bg)",
                    color: isClosedSuccess
                      ? "var(--color-text-muted)"
                      : "var(--color-notifications)",
                  }}
                >
                  <CreditCardOffOutlined />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  isClosedSuccess
                    ? t("infoCard.closeCard.success")
                    : t("infoCard.closeCard.primary")
                }
                secondary={t("infoCard.closeCard.secondary")}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "var(--font-sm)",
                      color: isClosedSuccess
                        ? "var(--color-text-muted)"
                        : "var(--color-text-primary)",
                      fontWeight: 500,
                    },
                  },
                  secondary: {
                    sx: {
                      color: "var(--color-text-muted)",
                      fontSize: "var(--font-xs)",
                    },
                  },
                }}
              />
            </Stack>

            <Box
              sx={{
                width: "12px",
                height: "12px",
                flexShrink: 0,
                WebkitMaskImage: 'url("/src/shared/icons/go-through.svg")',
                maskImage: 'url("/src/shared/icons/go-through.svg")',
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                maskSize: "contain",
                bgcolor: isClosedSuccess
                  ? "var(--color-text-muted)"
                  : "var(--color-text-primary)",
              }}
            />
          </ListItemButton>
        </Box>
      </Stack>

      <CloseCardModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        cardId={card.cardId}
        onSuccess={handleSuccessClose}
      />

      <UnblockCardModal
        open={isUnblockModalOpen}
        onClose={() => setIsUnblockModalOpen(false)}
        cardId={card.cardId}
        onSuccess={handleSuccessUnblock}
      />
    </>
  );
};

export default CardInfo;
