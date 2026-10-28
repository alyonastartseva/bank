const LOGIN_ERROR_MESSAGES: Record<string, string> = {
  400: "Проверьте правильность ввёденных данных.",
  401: "Неверный email или пароль.",
  403: "Доступ к аккаунту запрещён.",
  429: "Слишком много попыток входа. Попробуйте позже.",
  FETCH_ERROR: "Не удалось связаться с сервером.",
  TIMEOUT_ERROR: "Превышено время ожидания ответа сервера.",
};

const DEFAULT_LOGIN_ERROR_MESSAGE = "Не удалось войти в аккаунт. Попробуйте позже";

export const getLoginErrorMessage = (error: unknown): string => {
  if (error === null || typeof error !== "object" || !("status" in error)) {
    return DEFAULT_LOGIN_ERROR_MESSAGE;
  }

  const status = error.status;

  if (typeof status !== "number" && typeof status !== "string") {
    return DEFAULT_LOGIN_ERROR_MESSAGE;
  }

  return LOGIN_ERROR_MESSAGES[String(status)] ?? DEFAULT_LOGIN_ERROR_MESSAGE;
};
