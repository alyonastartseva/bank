import type { ReactNode } from "react";
import styles from "./AccountsOverview.module.css";

type AccountActionProps = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  onClick?: () => void;
};

export const AccountAction = ({
  icon,
  title,
  subtitle,
  onClick,
}: AccountActionProps) => (
  <button type="button" className={styles.actionButton} onClick={onClick}>
    <span className={styles.actionIcon}>{icon}</span>
    <span className={styles.actionText}>
      <span className={styles.actionTitle}>{title}</span>
      <span className={styles.actionSubtitle}>{subtitle}</span>
    </span>
    <span className={styles.actionArrow} aria-hidden="true" />
  </button>
);
