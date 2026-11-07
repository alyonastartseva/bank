import {Box, IconButton} from "@mui/material";
import Typography from "@mui/material/Typography";
import {useTranslation} from "react-i18next";
import SavingAccountInterestSummary
  from "@/widgets/savingAccountInterestSummary/SavingAccountInterestSummary.tsx";
import {ProfileHeader} from "@/widgets/profile-header/ui/ProfileHeader.tsx";
import styles from "./SavingAccountInterestPage.module.css"
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {useNavigate} from "react-router-dom";
import SavingAccountInterestChart
  from "@/widgets/savingAccountInterestChart/SavingAccountInterestChart.tsx";
import SavingAccountInterestInfo
  from "@/widgets/savingAccountInterestInfo/SavingAccountInterestInfo.tsx";
import SavingAccountInterestHistory
  from "@/widgets/savingAccountInterestHistory/SavingAccountInterestHistory.tsx";
import InfoToKnow from "@/shared/ui/InfoToKnow/InfoToKnow.tsx";
import WbIncandescentOutlinedIcon from '@mui/icons-material/WbIncandescentOutlined';

function SavingAccountInterestPage() {

  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Box className={styles.container}>

      <Box className={styles.pageHeader}>
        <IconButton onClick={() => navigate(-1)} className={styles.backBtn}>
          <ArrowBackIcon className={styles.arrowBackIcon} />
        </IconButton>

        <ProfileHeader />
      </Box>

      <Box className={styles.containerTitle}>
        <Typography component="h1" variant="h4" className={styles.title}>
          {t("savingsInterest.title")}
        </Typography>
        <Typography component="p" variant="subtitle1" className={styles.subTitle}>
          {t("savingsInterest.subtitle")}
        </Typography>
      </Box>

      <Box>
        <SavingAccountInterestSummary />

        <Box className={styles.containerGrid}>
          <SavingAccountInterestChart />
          <SavingAccountInterestInfo />
          <SavingAccountInterestHistory />
          <InfoToKnow
            title={t("savingsInterest.info.title")}
            description={t("savingsInterest.info.description")}
            variantBadge={"iconBadgeWhite"}
            Icon={WbIncandescentOutlinedIcon}
            variantButton={"BTN"}
            buttonText={t("savingsInterest.info.more")}
          />
        </Box>

      </Box>
    </Box>
  );
}
export default SavingAccountInterestPage;
