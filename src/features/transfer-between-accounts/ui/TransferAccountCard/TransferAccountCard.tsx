
import type { TransferAccount } from "../../model/types";
import styles from "./TransferAccountCard.module.css";

import mastercardIcon from "@/shared/icons/mastercard.svg";
import visaIcon from "@/shared/icons/visa.svg";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface TransferAccountCardProps {
  title: string;
  account: TransferAccount;
  balanceLabel: string;
  balance: number;
  onSelectClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const brandIcons: Partial<Record<TransferAccount["brand"], string>> = {
  Mastercard: mastercardIcon,
  Visa: visaIcon,
};

export function TransferAccountCard({
  title,
  account,
  balanceLabel,
  balance,
  onSelectClick,
}: TransferAccountCardProps) {
  const logo = brandIcons[account.brand];

  return (
    <section className={styles.card}>
      <div className={styles.title}>{title}</div>

      <div className={styles.content}>
        <div className={styles.logo}>
          {logo ? (
            <img
              src={logo}
              alt={account.brand}
              className={styles.logoImage}
            />
          ) : (
            <span className={styles.brandFallback}>
              {account.brand}
            </span>
          )}
        </div>

        <div className={styles.accountInfo}>
          <div className={styles.accountLine}>
            <span className={styles.brand}>
              {account.brand}
            </span>

            <span className={styles.cardNumber}>
              •••• {account.lastFourDigits}
            </span>

            <span className={styles.currency}>
              {account.currency}
            </span>
          </div>

          <div className={styles.balanceLabel}>
            {balanceLabel}
          </div>

          <div className={styles.balance}>
            {balance.toFixed(2)} {account.currency}
          </div>
        </div>

        {onSelectClick && (
          <button
            type="button"
            className={styles.showMoreButton}
            onClick={onSelectClick}
            aria-label="Выбрать карту"
            aria-haspopup="true"
          >
            <KeyboardArrowDownIcon
              className={styles.showMore}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </section>
  );
}
