import {
  ArrowForward,
  Percent,
  ReceiptLongOutlined,
  SwapVert,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import styles from "./SavingsAccountOperations.module.css";

type OperationType = "topUp" | "interest" | "transfer";

interface Operation {
  type: OperationType;
  amount: string;
  date: string;
}

interface SavingsAccountOperationsProps {
  operations: Operation[];
  onOpen: () => void;
}

const getOperationIcon = (type: OperationType) => {
  if (type === "interest") return <Percent />;
  if (type === "transfer") return <ReceiptLongOutlined />;
  return <SwapVert />;
};

export const SavingsAccountOperations = ({
  operations,
  onOpen,
}: SavingsAccountOperationsProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.card}>
      <div className={styles.sectionHead}>
        <h2>{t("savingsAccountPage.operations.title")}</h2>
        <button type="button" className={styles.detailsLink} onClick={onOpen}>
          {t("savingsAccountPage.operations.all")} <ArrowForward />
        </button>
      </div>
      <div>
        {operations.map((operation) => (
          <button
            type="button"
            className={styles.operation}
            key={`${operation.type}-${operation.date}`}
            onClick={onOpen}
          >
            <i className={styles.operationIcon}>{getOperationIcon(operation.type)}</i>
            <span>{t(`savingsAccountPage.operations.${operation.type}`)}</span>
            <b className={operation.amount.startsWith("+") ? styles.success : undefined}>
              {operation.amount}
              <small>{operation.date}</small>
            </b>
          </button>
        ))}
      </div>
    </section>
  );
};

export type { Operation, OperationType };
