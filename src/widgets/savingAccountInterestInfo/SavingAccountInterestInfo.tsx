import {Badge, Box, Divider} from "@mui/material";
import styles from "./SavingAccountInterestInfo.module.css"
import {useTranslation} from "react-i18next";
import CurrencyExchangeOutlinedIcon from '@mui/icons-material/CurrencyExchangeOutlined';
import Typography from "@mui/material/Typography";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function SavingAccountInterestInfo(){

  const {t} = useTranslation();

  return(
    <Box className={styles.container}>

      <Box className={styles.containerTitle}>
        <Badge className={styles.percentBadge}>
          <CurrencyExchangeOutlinedIcon className={styles.percentIcon} aria-hidden="true" />
        </Badge>
        <Box>
          <Typography variant="h5" component="p" className={styles.title}>
            {t("savingsInterest.income.title")}
          </Typography>
          <Typography variant="h6" component="p" className={styles.subTitle}>
            {t("savingsInterest.income.description", {amount: "100 000", currency: "USD", rate: "6,5%"})}
          </Typography>
        </Box>
      </Box>

      <Divider
        className={styles.infoDivider}
        aria-hidden="true"
      />

      <Box className={styles.containerUSD}>
        <Box>
          <Typography variant="h4" component="p" className={styles.titleMoney}>
            + 537,50 USD
          </Typography>
          <Typography component="p" className={styles.subTitle}>
            {t("savingsInterest.income.period")}
          </Typography>
        </Box>
        <InfoOutlinedIcon />
      </Box>
    </Box>
  )
}

export default SavingAccountInterestInfo;