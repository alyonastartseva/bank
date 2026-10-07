import React, { useState } from "react";
import { useMediaQuery, Stack, Box, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import classNames from "classnames";
import { ProfileHeader } from "@/widgets/profile-header/ui/ProfileHeader";
import SavingAccountTermsTabs from "@/widgets/savingAccountTermsTabs/SavingAccountTermsTabs";
import SavingAccountTermsSummary from "@/widgets/savingAccountTermsSummary/SavingAccountTermsSummary";
import SavingAccountTermsList from "@/widgets/savingAccountTerms/SavingAccountTermsList";
import InfoToKnow from "@/shared/ui/InfoToKnow/InfoToKnow";
import styles from "./TermsSavingsPage.module.css";

const TermsSavingsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const isDesktop = useMediaQuery("(min-width: 720px)");

  const [activeTab, setActiveTab] = useState(0);
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleAccordionChange =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      if (!isDesktop) {
        setExpanded(isExpanded ? panel : false);
      }
    };

  return (
    <div className={classNames(styles.page, !isDesktop && styles.mobilePage)}>
      <Stack spacing={2} alignItems="flex-start" className={styles.topSectionWrapper}>
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          className={styles.headerWrapper}
        >
          {isDesktop && (
            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate(-1)}
              aria-label="Назад"
            >
              <ArrowBackIcon fontSize="small" />
            </button>
          )}
          <Box sx={{ flexGrow: 1 }}>
            <ProfileHeader />
          </Box>
        </Stack>

        <Stack spacing={0.5} alignItems="flex-start" className={styles.heroBanner}>
          <Typography
            sx={{
              fontSize: "var(--font-lg)",
              color: "var(--color-text-primary)",
              fontWeight: "700",
              textAlign: "left",
            }}
          >
            {t("savingsConditions.title")}
          </Typography>
          <Typography
            sx={{
              fontSize: "var(--font-md)",
              color: "var(--color-text-muted)",
              lineHeight: 1.4,
              textAlign: "left",
            }}
          >
            {t("savingsConditions.subtitle")}
          </Typography>
        </Stack>
      </Stack>

      <SavingAccountTermsTabs
        activeTab={activeTab}
        isDesktop={isDesktop}
        onTabChange={handleTabChange}
      />

      <SavingAccountTermsSummary />

      <SavingAccountTermsList
        isDesktop={isDesktop}
        expanded={expanded}
        onAccordionChange={handleAccordionChange}
      />

      <InfoToKnow
        title={t("savingsConditions.alert.title")}
        description={t("savingsConditions.alert.desc")}
      />
    </div>
  );
};

export default TermsSavingsPage;
