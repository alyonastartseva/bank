import type { RootState } from "@/app/store/store";
import { clearUserData } from "@/entities/slices/bankSlice";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

const API_BASE_URL = import.meta.env.DEV ? "" : import.meta.env.VITE_API_BASE_URL;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,

  prepareHeaders: (headers, { getState, endpoint }) => {
    headers.set("Content-Type", "application/json");
    headers.set("Accept", "*/*");

    if (endpoint === "login" || endpoint === "createUser") {
      return headers;
    }

    const state = getState() as RootState;
    const token = state.bank.token || localStorage.getItem("bank_token");

    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const stateBeforeRequest = api.getState() as RootState;
  const tokenBeforeRequest = stateBeforeRequest.bank.token;

  const result = await rawBaseQuery(args, api, extraOptions);

  const isLoginRequest = [
    "login",
    "getCurrentIdentity",
    "getLoginUser",
  ].includes(api.endpoint);

  if (result.error?.status === 401 && !isLoginRequest && tokenBeforeRequest) {
    const currentState = api.getState() as RootState;
    const currentToken = currentState.bank.token;

    if (currentToken === tokenBeforeRequest) {
      api.dispatch(clearUserData());
      api.dispatch(baseApi.util.resetApiState());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "userApi",

  baseQuery: baseQueryWithAuth,

  tagTypes: [
    "User",
    "Settings",
    "Account",
    "Transaction",
    "Registration",
    "Balance",
    "Card",
    "CashFlow",
  ],

  endpoints: () => ({}),
});
