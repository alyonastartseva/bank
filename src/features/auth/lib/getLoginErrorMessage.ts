export type LoginErrorCode =
  | "invalidCredentials"
  | "badRequest"
  | "forbidden"
  | "rateLimited"
  | "serverError"
  | "network"
  | "timeout"
  | "unknown";

const STATUS_ERROR_CODES: Record<number, LoginErrorCode> = {
  400: "badRequest",
  401: "invalidCredentials",
  403: "forbidden",
  429: "rateLimited",
};

const STRING_STATUS_ERROR_CODES: Record<string, LoginErrorCode> = {
  FETCH_ERROR: "network",
  TIMEOUT_ERROR: "timeout",
  PARSING_ERROR: "serverError",
};

export const getLoginErrorCode = (error: unknown): LoginErrorCode => {
  if (error === null || typeof error !== "object" || !("status" in error)) {
    return "unknown";
  }

  const status = error.status;

  if (typeof status === "number") {
    if (status >= 500) {
      return "serverError";
    }

    return STATUS_ERROR_CODES[status] ?? "unknown";
  }

  if (typeof status === "string") {
    return STRING_STATUS_ERROR_CODES[status] ?? "unknown";
  }

  return "unknown";
};
