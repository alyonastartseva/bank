import Container from "@mui/material/Container";
import { Box } from "@mui/material";
import Typography from "@mui/material/Typography";
import {useTranslation} from "react-i18next";
import SavingAccountInterestSummary
  from "@/widgets/savingAccountInterestSummary/savingAccountInterestSummary.tsx";

function SavingAccountInterestPage() {

  const { t } = useTranslation();

  return (
    <Container maxWidth="sm">
      <Box>
        <Typography component="h1" variant="h4">
          {t("savingsInterest.title")}
        </Typography>
        <Typography component="p" variant="subtitle1">
          {t("savingsInterest.subtitle")}
        </Typography>
      </Box>

      <Box>
        <SavingAccountInterestSummary />
      </Box>
    </Container>
  );
}
export default SavingAccountInterestPage;
