import { Navigate } from "react-router-dom";
import { AppRoutes } from "@/shared/config/routes";
import type { RootState } from "../store/store";
import { useSelector } from "react-redux";

export const RootRedirect = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.bank.isAuth && Boolean(state.bank.token)
  );

  return <Navigate to={isAuthenticated ? AppRoutes.HOME : AppRoutes.SIGN_IN} replace />;
};
