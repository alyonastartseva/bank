import { useNavigate } from "react-router-dom";
import styles from "./RequestMoneyPage.module.css";
import { RequestMoneyForm } from "@/features/request-money/ui/RequestMoneyForm.tsx";
import { useAppSelector } from "@/shared/hooks/hooksReducer.ts";

const RequestMoneyPage = () => {
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.bank.user);

  const handleSucces = () => navigate(-1);

  const initialData = user
    ? {
        fullName: user.fullName || "",
        email: user.email || "",
        description: user.fullName || "",
        monthlyDueBy: [],
      }
    : undefined;

  return (
    <div className={styles.RequestMoneyPage}>
      <RequestMoneyForm onSucces={handleSucces} initialData={initialData} />
    </div>
  );
};

export default RequestMoneyPage;
