import { baseApi } from "@/shared/api/baseApi";
import { API_ENDPOINTS } from "@/shared/config/endpoints";
import type { User } from "@/entities/user/model/types";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}

export interface CurrentUserIdentity {
  userId: number;
  authenticated: boolean;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: API_ENDPOINTS.AUTH.LOGIN,
        method: "POST",
        body: credentials,
      }),
    }),

    getCurrentIdentity: build.mutation<CurrentUserIdentity, string>({
      query: (token) => ({
        url: API_ENDPOINTS.AUTH.ME,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),

    getLoginUser: build.mutation<User, { token: string; userId: number }>({
      query: ({ token, userId }) => ({
        url: API_ENDPOINTS.USER.GET_BY_ID(userId),
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

export const { useLoginMutation, useGetCurrentIdentityMutation, useGetLoginUserMutation, } = authApi;
