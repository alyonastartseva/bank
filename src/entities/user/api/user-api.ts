import { baseApi } from "@/shared/api/baseApi";
import { API_ENDPOINTS } from "@/shared/config/endpoints";
import type { User, Registration, CreateRegistrationRequest } from "../model/types";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export interface UpdateUserRequest {
  fullName?: string;
  email?: string;
  phone?: string;
  birthDate?: string;
}

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUser: build.query<User, number>({
      query: (userId: number) => API_ENDPOINTS.USER.GET_BY_ID(userId),
      providesTags: (result: User | undefined, error: FetchBaseQueryError | undefined, userId: number) => [{ type: "User", id: userId }],
    }),
    createUser: build.mutation<Registration, CreateRegistrationRequest>({
      query: (body: CreateRegistrationRequest) => ({
        url: "/users/register",
        method: "POST",
        body,
      }),
    }),
    changePassword: build.mutation<void, { oldPassword: string; newPassword: string }>({
      query: (body: { oldPassword: string; newPassword: string }) => ({
        url: API_ENDPOINTS.USER.CHANGE_PASSWORD,
        method: "POST",
        body,
      }),
    }),

    updateUser: build.mutation<User, { userId: number; data: UpdateUserRequest }>({
      query: ({ userId, data }) => ({
        url: API_ENDPOINTS.USER.UPDATE(userId), // или напрямую: `/users/${userId}`
        method: "PATCH",
        body: data,
      }),
      // 3. Инвалидируем кэш getUser, чтобы данные обновились автоматически
      invalidatesTags: (result, error, { userId }) => [{ type: "User", id: userId }],
    }),
  }),
});

export const {
  useGetUserQuery,
  useChangePasswordMutation,
  useCreateUserMutation,
  useUpdateUserMutation,
} = userApi;
