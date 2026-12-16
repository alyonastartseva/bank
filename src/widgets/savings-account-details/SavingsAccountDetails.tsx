import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import copyIcon from "@/shared/icons/copy.svg";
import copySuccessIcon from "@/shared/icons/copy-success.svg";
import styles from "./SavingsAccountDetails.module.css";

interface SavingsAccountDetail {
  icon: ReactNode;
  label: string;
  value: string;
  copy?: boolean;
  success?: boolean;
}

interface SavingsAccountDetailsProps {
  details: SavingsAccountDetail[];
  copied: boolean;
  onCopy: () => void;
}

export const SavingsAccountDetails = ({
  details,
  copied,
  onCopy,
}: SavingsAccountDetailsProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.card}>
      <h2>{t("savingsAccountPage.details.title")}</h2>
      {details.map((detail) => (
        <div className={styles.detail} key={detail.label}>
          <span>
            {detail.icon}
            {detail.label}
          </span>
          <b className={detail.success ? styles.success : undefined}>
            {detail.success && <span className={styles.statusDot} aria-hidden="true" />}
            {detail.value}
          </b>
          {detail.copy && (
            <button
              type="button"
              className={styles.copyButton}
              onClick={onCopy}
              aria-label={t("savingsAccountPage.details.copy")}
            >
              <img src={copied ? copySuccessIcon : copyIcon} alt="" aria-hidden="true" />
            </button>
          )}
        </div>
      ))}
    </section>
  );
};

export type { SavingsAccountDetail };
