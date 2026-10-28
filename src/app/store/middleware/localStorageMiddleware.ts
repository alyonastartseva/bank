import { isAction, type Middleware } from "@reduxjs/toolkit";

const USER_ACTIONS = ["bank/addUser", "bank/addToken", "bank/setAuthSession"];

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  if (!isAction(action)) {
    return next(action);
  }

  const result = next(action);

  if (action.type === "bank/clearUserData") {
    localStorage.removeItem("bank_user");
    localStorage.removeItem("bank_token");

    return result;
  }

  if (USER_ACTIONS.includes(action.type)) {
    const { user, token } = store.getState().bank;

    const safeUser = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
    };

    localStorage.setItem("bank_user", JSON.stringify(safeUser));

    if (token) {
      localStorage.setItem("bank_token", token);
    } else {
      localStorage.removeItem("bank_token");
    }
  }

  return result;
};
