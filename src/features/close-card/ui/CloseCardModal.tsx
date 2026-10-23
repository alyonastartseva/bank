import React, { useState } from "react";
import { useCloseCardMutation } from "@/entities/card/api/card-api";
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
import styles from "./CloseCardModal.module.css";

interface CloseCardModalProps {
  open: boolean;
  onClose: () => void;
  cardId: string;
  onSuccess?: () => void;
}

export const CloseCardModal = ({
  open,
  onClose,
  cardId,
  onSuccess,
}: CloseCardModalProps) => {
  const { t } = useTranslation();
  const [errorText, setErrorText] = useState<string | null>(null);

  const [successText, setSuccessText] = useState<string | null>(null)

  const [closeCard, { isLoading }] = useCloseCardMutation();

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

      await closeCard(cardId).unwrap();

      setSuccessText(t("infoCard.closeCard.success"));

      if (onSuccess) onSuccess();
      
      setTimeout(() => {
        handleClose()
      }, 1000);

    } catch (error: unknown) {
      console.error("Не удалось закрыть карту:", error);

      const serverError = error as { status?: number };

      if (serverError?.status === 409) {
        setErrorText(t("infoCard.closeCard.errors.409"));
      } else if (serverError?.status === 404) {
        setErrorText(t("infoCard.closeCard.errors.404"));
      } else {
        setErrorText(t("infoCard.closeCard.errors.default"));
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isLoading ? undefined : onClose}
      aria-labelledby="close-card-dialog-title"
    >
      <DialogTitle id="close-card-dialog-title" className={styles.title}>
        {t("infoCard.closeCard.modalTitle")}
      </DialogTitle>

      <DialogContent>
        <DialogContentText>{t("infoCard.closeCard.modalDescription")}</DialogContentText>

        {errorText && (
          <Box className={styles.alertContainer}>
            <Alert severity="error">{errorText}</Alert>
          </Box>
        )}

        {successText && (
          <Box className={styles.alertContainer}>
            <Alert severity="success">{successText}</Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions className={styles.actions}>
        <Button
          onClick={onClose}
          disabled={isLoading || !!successText}
          variant="text"
          className={styles.cancelButton}
        >
          {t("infoCard.closeCard.cancel")}
        </Button>

        <Button
          onClick={handleConfirm}
          disabled={isLoading || !!successText}
          variant="contained"
          color="error"
          startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : null}
        >
          {t("infoCard.closeCard.confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
