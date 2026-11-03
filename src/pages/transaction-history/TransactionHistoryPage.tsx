import { Box } from "@mui/material";
import { TransactionHistoryList } from "@/widgets/transaction-history-list";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import { Outlet } from "react-router-dom";
import clsx from "clsx";
import styles from "./TransactionHistoryPage.module.css";

const TransactionHistoryPage = () => {
  return (
    <Box className={layoutStyles.page}>
      <Box className={clsx(layoutStyles.container, styles.container)}>
        <TransactionHistoryList />
        <Outlet></Outlet>
      </Box>
    </Box>
  );
};

export default TransactionHistoryPage;
