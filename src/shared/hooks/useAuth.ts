import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "./hooksReducer";
import { useLoginMutation } from "@/entities/auth/api/auth-api";
import type { LoginRequest } from "@/entities/auth/api/auth-api";

import { setAuthSession, clearUserData } from "@/entities/slices/bankSlice";

import { baseApi } from "../api/baseApi";
import { baseKycApi } from "@/entities/kyc/api/base-kys-api";
import { AppRoutes } from "../config/routes";
import { showToast } from "@/entities/slices/toastSlice";
import { ToastTypeEnum } from "../types/enums";

const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const signIn = async (credentials: LoginRequest): Promise<void> => {
    const response = await login(credentials).unwrap();

    if (!response.accessToken?.trim()) {
      throw new Error("Сервер не вернул токен авторизации");
    }

    if (response.tokenType?.toLowerCase() !== "bearer") {
      throw new Error("Неподдерживаемый тип токена");
    }

    dispatch(
      setAuthSession({
        token: response.accessToken,
        user: {
          id: "",
          fullName: "",
          email: credentials.email,
          phoneNumber: "",
        },
      })
    );

    navigate(AppRoutes.HOME, { replace: true });
  };

  const signOut = () => {
    // удаляем токен и данные юзера из redux и localStorage через middleware.
    dispatch(clearUserData());
    // очищаем кэши обоих api-слайсов.
    dispatch(baseApi.util.resetApiState());
    dispatch(baseKycApi.util.resetApiState());
    // редиректим юзера на страницу входа
    navigate(AppRoutes.SIGN_IN, { replace: true });

    dispatch(
      showToast({
        message: "Вы вышли из аккаунта.",
        type: ToastTypeEnum.Info,
      })
    );
  };

  return {
    signIn,
    signOut,
    isLoading,
  };
};

export default useAuth;
