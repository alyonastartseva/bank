export const getLoginErrorMessage = (error: unknown): string => {
  const status =
    error !== null && typeof error === "object" && "status" in error
      ? error.status
      : undefined;

  switch (status) {
    case 400:
      return "Проверьте правильность ввёденных данных.";

    case 401:
      return "Неверный email или пароль.";

    case 403:
      return "Доступ к аккаунту запрещён.";

    case 429:
      return "Слишком много попыток входа. Попробуйте позже.";

    case "FETCH_ERROR":
    case "TIMEOUT_ERROR":
      return "Не удалось связаться с сервером.";

    default:
      return "Не удалось войти в аккаунт. Попробуйте позже.";
  }
};
