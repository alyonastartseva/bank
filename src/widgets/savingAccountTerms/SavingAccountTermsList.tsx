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
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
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
      sx={{ width: "25px", height: "25px", color: "var(--color-text-primary)" }}
      aria-hidden="true"
    />
  ),
  "min-amount": (
    <AccountBalanceWalletOutlinedIcon
      sx={{ width: "25px", height: "25px", color: "var(--color-text-primary)" }}
      aria-hidden="true"
    />
  ),
  deposit: (
    <CreditCardOutlinedIcon
      sx={{ width: "25px", height: "25px", color: "var(--color-text-primary)" }}
      aria-hidden="true"
    />
  ),
  withdrawal: (
    <SyncAltOutlinedIcon
      sx={{ width: "25px", height: "25px", color: "var(--color-text-primary)" }}
      aria-hidden="true"
    />
  ),
  insurance: (
    <SecurityOutlinedIcon
      sx={{ width: "25px", height: "25px", color: "var(--color-text-primary)" }}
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
              sx={{ flexGrow: 1 }}
            >
              <Badge
                sx={{
                  width: "54px",
                  height: "54px",
                  backgroundColor: "var(--color-paper-bg)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {iconMap[item.id] || null}
              </Badge>

              <Stack spacing="4px" alignItems="flex-start">
                <Typography
                  sx={{
                    fontSize: "var(--font-sm)",
                    fontWeight: isDesktop ? "600" : "500",
                    color: "var(--color-text-primary)",
                  }}
                >
                  {item.title}
                </Typography>
                {isDesktop && (
                  <Typography
                    sx={{
                      color: "var(--color-text-muted)",
                      fontSize: "var(--font-sm)",
                      lineHeight: 1.4,
                      textAlign: "left",
                    }}
                  >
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
                <Typography
                  sx={{
                    fontSize: "var(--font-sm)",
                    fontWeight: "500",
                    color: "var(--color-primary)",
                  }}
                >
                  {t("savingsConditions.details.more")}
                </Typography>
                <ChevronRightIcon
                  fontSize="small"
                  sx={{ color: "var(--color-primary)" }}
                />
              </button>
            )}
          </AccordionSummary>

          {!isDesktop && (
            <AccordionDetails className={styles.accordionDetails}>
              <Typography
                sx={{
                  color: "var(--color-text-muted)",
                  fontSize: "var(--font-xs)",
                  lineHeight: 1.45,
                  textAlign: "left",
                }}
              >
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
