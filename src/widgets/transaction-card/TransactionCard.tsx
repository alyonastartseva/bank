import type { TransactionDetailsViewModel } from "@/entities/transaction/model/transactionViewModel";
import { Box } from "@mui/material";
import { ShortDescription } from "../../entities/transaction/ui/shortDescription/ui/ShortDescription";
import { TransactionDescription } from "@/entities/transaction/ui/description/ui/TransactionDescription";

const TransactionCard = ({
  transaction,
}: {
  transaction: TransactionDetailsViewModel;
}) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
      <ShortDescription
        currency={transaction.currency}
        icon={transaction.icon}
        name={transaction.name}
        amount={transaction.amount}
        category={transaction.category}
        direction={transaction.direction}
      />
      <TransactionDescription
        id={transaction.id}
        sourceAccountId={transaction.sourceAccountId}
        category={transaction.category}
        status={transaction.status}
        createdAt={transaction.createdAt}
        description={transaction.description}
      />
    </Box>
  );
};

export { TransactionCard };
