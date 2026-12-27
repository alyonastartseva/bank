import { useState } from "react";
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
import { useDeleteUserMutation } from "@/entities/user/api/user-api";
import styles from "./DeleteProfileModal.module.css";

interface DeleteProfileModalProps {
  open: boolean;
  onClose: () => void;
  userId: number;
  onSuccess?: () => void;
}

export const DeleteProfileModal = ({
  open,
  onClose,
  userId,
  onSuccess,
}: DeleteProfileModalProps) => {
  const { t } = useTranslation();
  const [errorText, setErrorText] = useState<string | null>(null);

  const [deleteUser, { isLoading }] = useDeleteUserMutation();

  const handleClose = () => {
    if (isLoading) return;
    setErrorText(null);
    onClose();
  };

  const handleConfirm = async () => {
    try {
      setErrorText(null);

      await deleteUser(userId).unwrap();

      onSuccess?.();
    } catch (error: unknown) {
      console.error("Не удалось удалить профиль:", error);

      const serverError = error as { status?: number };

      if (serverError?.status === 404) {
        setErrorText(t("editProfile.deleteProfile.errors.404"));
      } else {
        setErrorText(t("editProfile.deleteProfile.errors.default"));
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="delete-profile-dialog-title"
    >
      <DialogTitle id="delete-profile-dialog-title" className={styles.title}>
        {t("editProfile.deleteProfile.modalTitle")}
      </DialogTitle>

      <DialogContent>
        <DialogContentText>
          {t("editProfile.deleteProfile.modalDescription")}
        </DialogContentText>

        {errorText && (
          <Box className={styles.alertContainer}>
            <Alert severity="error">{errorText}</Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions className={styles.actions} sx={{ justifyContent: "center" }}>
        <Button
          onClick={handleClose}
          disabled={isLoading}
          variant="text"
          className={styles.cancelButton}
        >
          {t("editProfile.deleteProfile.cancel")}
        </Button>

        <Button
          onClick={handleConfirm}
          disabled={isLoading}
          variant="contained"
          color="error"
          startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : null}
        >
          {t("editProfile.deleteProfile.confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};