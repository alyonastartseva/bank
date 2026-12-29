import { useState } from "react";
import { useUnblockCardMutation } from "@/entities/card/api/card-api";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const HTTP_STATUS_NOT_FOUND = 404;
const HTTP_STATUS_CONFLICT = 409;

interface UnblockCardModalProps {
  open: boolean;
  onClose: () => void;
  cardId: string;
  onSuccess?: () => void;
}

export const UnblockCardModal = ({
  open,
  onClose,
  cardId,
  onSuccess,
}: UnblockCardModalProps) => {
  const { t } = useTranslation();
  const [errorText, setErrorText] = useState<string | null>(null);
  const [successText, setSuccessText] = useState<string | null>(null);

  const [unblockCard, { isLoading }] = useUnblockCardMutation();

  const handleClose = () => {
    if (!isLoading) {
      setErrorText(null);
      setSuccessText(null);
      onClose();
    }
  };

  const handleConfirm = async () => {
    try {
      setErrorText(null);
      setSuccessText(null);

      await unblockCard(cardId).unwrap();

      setSuccessText(t("cards.unblockSuccess"));

      onSuccess?.();

    } catch (error: unknown) {
      const serverError = error as { status?: number };

      if (serverError?.status === HTTP_STATUS_NOT_FOUND) {
        setErrorText(t("infoCard.unblockCard.errors.404"));
      } else if (serverError?.status === HTTP_STATUS_CONFLICT) {
        setErrorText(t("infoCard.unblockCard.errors.409"));
      } else {
        setErrorText(t("infoCard.unblockCard.errors.default"));
      }
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ textAlign: "center" }}>
        {t("infoCard.unblockCard.modalTitle")}
      </DialogTitle>

      <DialogContent>
        <DialogContentText>
          {t("infoCard.unblockCard.modalDescription")}
        </DialogContentText>

        {errorText && (
          <Box sx={{ mt: 2 }}>
            <Alert severity="error">{errorText}</Alert>
          </Box>
        )}

        {successText && (
          <Box sx={{ mt: 2 }}>
            <Alert severity="success">{successText}</Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ padding: "16px", gap: "8px", justifyContent: "center" }}>
        <Button
          onClick={handleClose}
          disabled={isLoading}
          variant="text"
          color="inherit"
        >
          {t("infoCard.unblockCard.cancel")}
        </Button>

        <Button
          onClick={handleConfirm}
          disabled={isLoading || !!successText}
          variant="contained"
          color="primary"
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : null
          }
        >
          {t("infoCard.unblockCard.confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
