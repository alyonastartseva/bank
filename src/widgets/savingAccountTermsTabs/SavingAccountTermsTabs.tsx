import React from "react";
import { Stack, Tabs, Tab, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import styles from "./SavingAccountTermsTabs.module.css";

interface SavingAccountTermsTabsProps {
  activeTab: number;
  isDesktop: boolean;
  onTabChange: (_: React.SyntheticEvent, newValue: number) => void;
}

const SavingAccountTermsTabs = ({
  activeTab,
  isDesktop,
  onTabChange,
}: SavingAccountTermsTabsProps) => {
  const { t } = useTranslation();

  return (
    <Stack direction="row" className={styles.tabsContainer}>
      <Tabs
        value={activeTab}
        onChange={onTabChange}
        variant={isDesktop ? "standard" : "fullWidth"}
        scrollButtons={false}
        className={styles.tabs}
      >
        <Tab
          component={Typography}
          sx={{
            fontSize: "var(--font-md)",
            color: "var(--color-text-primary) !important",
          }}
          label={t("savingsConditions.tabs.conditions")}
          className={styles.tabItem}
        />
        <Tab
          component={Typography}
          sx={{
            fontSize: "var(--font-md)",
            color: "var(--color-text-primary) !important",
          }}
          label={t("savingsConditions.tabs.rates")}
          className={styles.tabItem}
        />
        <Tab
          component={Typography}
          sx={{
            fontSize: "var(--font-md)",
            color: "var(--color-text-primary) !important",
          }}
          label={t("savingsConditions.tabs.deposit")}
          className={styles.tabItem}
        />
        <Tab
          component={Typography}
          sx={{
            fontSize: "var(--font-md)",
            color: "var(--color-text-primary) !important",
          }}
          label={t("savingsConditions.tabs.withdrawal")}
          className={styles.tabItem}
        />
        <Tab
          component={Typography}
          sx={{
            fontSize: "var(--font-md)",
            color: "var(--color-text-primary) !important",
          }}
          label={t("savingsConditions.tabs.faq")}
          className={styles.tabItem}
        />
      </Tabs>
    </Stack>
  );
};

export default SavingAccountTermsTabs;
