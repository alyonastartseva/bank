import { Alert, Box, Snackbar, useMediaQuery, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import CardComponent from "@/widgets/card/CardComponent";
import { AddCardForm, useCardForm } from "@/features/add-card";
import { cardMock } from "@/widgets/card/cardMock";
import { DecorativeEllipse } from "@/shared/ui/decorative-ellipse/DecorativeEllipse";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import styles from "./AddNewCardPage.module.css";
import { useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import { useIssueCardMutation } from "@/entities/card/api/card-api";
import React, { useRef, useState } from "react";
import { mapCardToUi } from "@/entities/card/model/adapters";
import type { IssueCardResponse } from "@/entities/card/model/types";

const AddNewCardPage = () => {
  const { formData, errors, handleChange, submitForm } = useCardForm();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  const { data: accountsResponse } = useGetMyAccountsQuery();
  const accountId = accountsResponse?.content?.[0]?.externalId;

  const [issueCard, { isLoading }] = useIssueCardMutation();
  const [issuedCard, setIssuedCard] = useState<IssueCardResponse | null>(null);
  const idempotencyKeyRef = useRef(crypto.randomUUID());

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const handleSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();

    if (!accountId) {
      setSnackbar({
        open: true,
        message: t("errors.accountNotFound"),
        severity: "error",
      });
      return;
    }

    submitForm(async (data) => {
      try {
        const result = await issueCard({
          body: {
            accountId,
            holderName: data.cardholderName,
          },
          idempotencyKey: idempotencyKeyRef.current,
        }).unwrap();

        setIssuedCard(result);

        setSnackbar({
          open: true,
          message: t("addNewCard.cardAdded"),
          severity: "success",
        });
      } catch (error) {
        let errorMessage = t("errors.issueCardFailed");

        if (error && typeof error === "object") {
          const err = error as {
            data?: { message?: string; error?: string } | string;
            message?: string;
            status?: number;
          };

          if (typeof err.data === "string") {
            if (err.data) {
              errorMessage = err.data;
            }
          } else if (err.data?.message) {
            errorMessage = err.data.message;
          } else if (err.data?.error) {
            errorMessage = err.data.error;
          } else if (err.message) {
            errorMessage = err.message;
          }

          if (err.status === 403) {
            errorMessage = t("errors.accountNotOwned");
          } else if (err.status === 404) {
            errorMessage = t("errors.accountNotFound");
          } else if (err.status === 409) {
            errorMessage = t("errors.idempotencyConflict");
          }
        }

        setSnackbar({
          open: true,
          message: errorMessage,
          severity: "error",
        });
      }
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
      <Box className={layoutStyles.page}>
        <Box className={layoutStyles.container}>
          <div className={styles.stack}>
            <div className={styles.cardWrapper}>
              <DecorativeEllipse round />
              <CardComponent
                card={issuedCard ? mapCardToUi(issuedCard) : cardMock}
                showCvv={!!issuedCard}
              />
            </div>
            <AddCardForm
              formData={formData}
              errors={errors}
              handleChange={handleChange}
              onSubmit={handleSubmit}
              hideButton={isDesktop || isLoading || !!issuedCard}
            />
          </div>
          {isDesktop && (
            <div className={styles.actions}>
              <button
                className={styles.cancelButton}
                onClick={() => navigate(-1)}
                disabled={isLoading}
              >
                {t("addNewCard.cancelButton")}
              </button>
              <button
                className={styles.submitButton}
                onClick={() => handleSubmit()}
                disabled={isLoading || !!issuedCard}
              >
                {isLoading ? t("common.loading") : t("addNewCard.addButton")}
              </button>
            </div>
          )}
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddNewCardPage;
