import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  Badge,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import SyncAltOutlinedIcon from "@mui/icons-material/SyncAltOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import { useTranslation } from "react-i18next";
import { getSavingsDetailsItems } from "./model/constants";
import type { SavingsConditionItem } from "./model/types";
import styles from "./SavingAccountTermsList.module.css";

interface SavingAccountTermsListProps {
  isDesktop: boolean;
  expanded: string | false;
  onAccordionChange: (
    panel: string
  ) => (_: React.SyntheticEvent, isExpanded: boolean) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  rate: (
    <PercentOutlinedIcon
      className={styles.termIcon}
      aria-hidden="true"
    />
  ),
  "min-amount": (
    <AccountBalanceWalletOutlinedIcon
      className={styles.termIcon}
      aria-hidden="true"
    />
  ),
  deposit: (
    <CreditCardOutlinedIcon
      className={styles.termIcon}
      aria-hidden="true"
    />
  ),
  withdrawal: (
    <SyncAltOutlinedIcon
      className={styles.termIcon}
      aria-hidden="true"
    />
  ),
  insurance: (
    <SecurityOutlinedIcon
      className={styles.termIcon}
      aria-hidden="true"
    />
  ),
};

const SavingAccountTermsList = ({
  isDesktop,
  expanded,
  onAccordionChange,
}: SavingAccountTermsListProps) => {
  const { t } = useTranslation();
  const detailsItems = getSavingsDetailsItems(t);

  return (
    <div className={styles.accordionContainer}>
      {detailsItems.map((item: SavingsConditionItem) => (
        <Accordion
          key={item.id}
          expanded={isDesktop ? true : expanded === item.id}
          onChange={onAccordionChange(item.id)}
          className={styles.customAccordion}
          disableGutters
          elevation={0}
        >
          <AccordionSummary
            expandIcon={!isDesktop && <ExpandMoreIcon className={styles.expandIcon} />}
            className={styles.accordionSummary}
            style={{ cursor: isDesktop ? "default" : "pointer" }}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing="16px"
              className={styles.summaryStack}
            >
              <Badge className={styles.iconBadge}>
                {iconMap[item.id] || null}
              </Badge>

              <Stack spacing="4px" alignItems="flex-start" className={styles.textBlock}>
                <Typography
                  className={styles.termTitle}
                  style={{ fontWeight: isDesktop ? "600" : "500" }}
                >
                  {item.title}
                </Typography>
                {isDesktop && (
                  <Typography className={styles.termDesc}>
                    {item.desc}
                  </Typography>
                )}
              </Stack>
            </Stack>

            {isDesktop && (
              <button
                type="button"
                className={styles.moreButtonLink}
                onClick={(e) => e.stopPropagation()}
              >
                <Typography className={styles.moreButtonText}>
                  {t("savingsConditions.details.more")}
                </Typography>
                
              </button>
            )}
          </AccordionSummary>

          {!isDesktop && (
            <AccordionDetails className={styles.accordionDetails}>
              <Typography className={styles.termDescMobile}>
                {item.desc}
              </Typography>
            </AccordionDetails>
          )}
        </Accordion>
      ))}
    </div>
  );
};

export default SavingAccountTermsList;
