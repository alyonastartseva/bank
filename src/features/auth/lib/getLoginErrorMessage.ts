export type LoginErrorCode =
  | "invalidCredentials"
  | "badRequest"
  | "forbidden"
  | "rateLimited"
  | "serverError"
  | "network"
  | "timeout"
  | "unknown";

const HTTP_STATUS = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR_MIN: 500,
} as const;

const STATUS_ERROR_CODES: Record<number, LoginErrorCode> = {
  [HTTP_STATUS.BAD_REQUEST]: "badRequest",
  [HTTP_STATUS.UNAUTHORIZED]: "invalidCredentials",
  [HTTP_STATUS.FORBIDDEN]: "forbidden",
  [HTTP_STATUS.TOO_MANY_REQUESTS]: "rateLimited",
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
    if (status >= HTTP_STATUS.INTERNAL_SERVER_ERROR_MIN) {
      return "serverError";
    }

    return STATUS_ERROR_CODES[status] ?? "unknown";
  }

  if (typeof status === "string") {
    return STRING_STATUS_ERROR_CODES[status] ?? "unknown";
  }

  return "unknown";
};
