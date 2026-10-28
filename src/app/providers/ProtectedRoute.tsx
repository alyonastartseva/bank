import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { AppRoutes } from "@/shared/config/routes";
import type { RootState } from "../store/store";
import { useSelector } from "react-redux";

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.bank.isAuth && Boolean(state.bank.token)
  );

  if (!isAuthenticated) {
    return <Navigate to={AppRoutes.SIGN_IN} replace />;
  }

  return <>{children}</>;
};
