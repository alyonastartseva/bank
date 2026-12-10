import { skipToken } from "@reduxjs/toolkit/query";
import { Alert, Box, Button, CircularProgress } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useGetTransactionByIdQuery } from "@/entities/transaction/api/transaction.api";
import { mapTransactionDetails } from "@/entities/transaction/lib/mapTransactionDetails";
import { Header } from "@/widgets/header/ui/Header";
import { TransactionCard } from "@/widgets/transaction-card/TransactionCard";
import { TransactionActions } from "./TransactionActions";
import styles from "./TransactionDetails.module.css";

const TransactionDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const {
    data: transactionResponse,
    isLoading,
    isError,
    refetch,
  } = useGetTransactionByIdQuery(id ?? skipToken);

  const renderContent = () => {
    if (!id) {
      return (
        <Box className={styles.state}>
          <Alert severity="warning">{t("transactionDetails.notFound")}</Alert>
        </Box>
      );
    }

    if (isLoading) {
      return (
        <Box className={styles.state}>
          <CircularProgress />
        </Box>
      );
    }

    if (isError) {
      return (
        <Box className={styles.state}>
          <Alert severity="error">{t("transactionDetails.loadError")}</Alert>
          <Button type="button" variant="contained" onClick={() => refetch()}>
            {t("transactionDetails.retry")}
          </Button>
        </Box>
      );
    }

    if (!transactionResponse) {
      return (
        <Box className={styles.state}>
          <Alert severity="info">{t("transactionDetails.notFound")}</Alert>
        </Box>
      );
    }

    const transaction = mapTransactionDetails(transactionResponse);

    return (
      <Box className={styles.content}>
        <TransactionCard transaction={transaction} />
        <TransactionActions transaction={transaction} />
      </Box>
    );
  };

  return (
    <Box className={styles.page}>
      <Header />
      <Box component="main" className={styles.container}>
        {renderContent()}
      </Box>
    </Box>
  );
};

export default TransactionDetails;
