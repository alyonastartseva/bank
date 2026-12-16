import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "./hooksReducer";
import { useLoginMutation, useGetCurrentIdentityMutation, useGetLoginUserMutation, } from "@/entities/auth/api/auth-api";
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

  const [login] = useLoginMutation();
  const [getCurrentIdentity] = useGetCurrentIdentityMutation();
  const [getLoginUser] = useGetLoginUserMutation();

  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (credentials: LoginRequest): Promise<void> => {
    setIsLoading(true);

    try {
      const response = await login(credentials).unwrap();

      if (
        typeof response.accessToken !== "string" ||
        !response.accessToken.trim()
      ) {
        throw new Error("Сервер не вернул токен авторизации");
      }

      if (response.tokenType?.toLowerCase() !== "bearer") {
        throw new Error("Неподдерживаемый тип токена");
      }

      const token = response.accessToken;

      const identity = await getCurrentIdentity(token).unwrap();

      if (
        identity?.authenticated !== true ||
        !Number.isSafeInteger(identity.userId) ||
        identity.userId <= 0
      ) {
        throw new Error("Не удалось определить текущего пользователя");
      }

      const user = await getLoginUser({
        token,
        userId: identity.userId,
      }).unwrap();

      if (
        !user ||
        user.id !== identity.userId ||
        typeof user.fullName !== "string" ||
        !user.fullName.trim() ||
        typeof user.email !== "string" ||
        !user.email.trim()
      ) {
        throw new Error("Сервер вернул некорректные данные пользователя");
      }

      dispatch(baseApi.util.resetApiState());
      dispatch(baseKycApi.util.resetApiState());

      dispatch(
        setAuthSession({
          token,
          user: {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: "",
          },
        })
      );

      navigate(AppRoutes.HOME, { replace: true });
    } finally {
      setIsLoading(false);
    }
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
