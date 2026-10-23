import { Box, Typography, Button, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";

import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import { AppRoutes } from "@/shared/config/routes";
import layoutStyles from "@/shared/styles/pageLayout.module.css"

import { SuccessIllustration } from "./components/SuccessIllustration/SuccessIllustration"
import { CreatedAccountCard } from "./components/CreatedAccountCard/CreatedAccountCard";

import styles from "./AccountOpeningSuccessPage.module.css";

const mockAccount = {
    accountNumber: "5832",
    balance: 1230,
    currency: "USD",
    accountType: "current" as const,
    status: "active" as const,
};

export default function AccountOpeningSuccessPage() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleMyAccountsClick = () => {
        navigate(AppRoutes.ACCOUNTS);
    };

    const handleTopUpClick = () => {
        navigate(AppRoutes.TOP_UP);
    };

    return (
        <Box className={layoutStyles.page}>
            <Box className={layoutStyles.container}>
                <Box className={styles.pageContainer}>
                    <Box className={styles.pageHeader}>
                        <IconButton
                        onClick={() => navigate(AppRoutes.ACCOUNTS)}
                        className={styles.backButton}
                        aria-label={t("accountOpeningSuccess.back")}
                        >
                            <ArrowBackIcon />
                        </IconButton>

                        <ProfileHeader />
                    </Box>

                    <Box className={styles.content}>
                        <Box component="section" className={styles.successSection}>
                            <SuccessIllustration />

                            <Typography
                            component="h1"
                            className={styles.successTitle}
                            >
                                {t("accountOpeningSuccess.title")}
                            </Typography>

                            <Typography
                            component="p"
                            className={styles.successDescription}
                            >
                                {t("accountOpeningSuccess.description")}
                            </Typography>
                        </Box>

                        <CreatedAccountCard account={mockAccount} />

                        <Box component="section" className={styles.notification}>
                            <Box className={styles.notificationIcon} aria-hidden="true">
                                <CelebrationOutlinedIcon />
                            </Box>

                            <Box className={styles.notificationContent}>
                                <Typography
                                component="h2"
                                className={styles.notificationTitle}
                                >
                                    {t("accountOpeningSuccess.notificationTitle")}
                                </Typography>

                                <Typography
                                component="p"
                                className={styles.notificationDescription}
                                >
                                    {t("accountOpeningSuccess.notificationDescription")}
                                </Typography>
                            </Box>
                        </Box>

                        <Box className={styles.actions}>
                            <Button
                            variant="outlined"
                            endIcon={<ArrowForwardIcon />}
                            onClick={handleMyAccountsClick}
                            className={styles.secondaryButton}
                            >
                                {t("accountOpeningSuccess.myAccounts")}
                            </Button>

                            <Button
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            onClick={handleTopUpClick}
                            className={styles.primaryButton}
                            >
                                {t("accountOpeningSuccess.topUp")}
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}