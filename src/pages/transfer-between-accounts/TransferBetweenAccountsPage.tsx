import { useLocation } from "react-router-dom";
import { Container, Box } from "@mui/material";
import layoutStyles from "@/shared/styles/pageLayout.module.css";
import { TransferBetweenAccounts } from "@/features/transfer-between-accounts";

interface TransferNavigationState {
  amount?: string;
}

export default function TransferBetweenAccountsPage() {
  const location = useLocation();
  const navigationState = location.state as TransferNavigationState | null;

  return (
    <Container maxWidth="md">
      <Box>
        <Box className={layoutStyles.stack}>

          <TransferBetweenAccounts amount={navigationState?.amount ?? "36.00"} />

        </Box>
      </Box>
    </Container>
  );
}
