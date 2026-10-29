import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/shared/test/renderWithProviders.tsx";
import {
  useGetMyAccountsQuery,
  useTransferBetweenAccountsMutation,
} from "@/entities/account/api/account-api.ts";
import { useGetTransactionsQuery } from "@/entities/transaction/api/transaction.api.ts";
import { ToastTypeEnum } from "@/shared/types/enums.ts";
import InternalTransferPage from "../InternalTransferPage";
import { mockAccounts, mockTransactions, mockEmptyTransactions } from "./constants";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "a2a.title": "Перевод между счетами",
        "a2a.subtitle": "Переводите деньги между своими счетами быстро и без комиссии",
        "a2a.transactionSubmit": "Перевести",
        "a2a.transactionSubmitting": "Переводим...",
        "a2a.fetchErrors.accounts": "Ошибка загрузки счетов, попробуйте позже",
        "a2a.fetchErrors.transactions": "Ошибка загрузки переводов, попробуйте позже",
        "a2a.toasts.success": "Средства успешно переведены!",
        "a2a.toasts.error": "Произошла ошибка перевода!",
        "a2a.internalTransfer.from": "Откуда",
        "a2a.internalTransfer.to": "Куда",
        "a2a.internalTransfer.amount": "Сумма перевода",
        "a2a.available": "Доступно",
        "a2a.myAccounts": "Мои счета",
        "a2a.lastTransactions": "Последние переводы",
        "a2a.fastTransfers.title": "Быстрые переводы",
        "a2a.internalTransfer.message": "Комментарий",
        "a2a.internalTransfer.messagePlaceholder": "Например: на накопления",
      };
      return translations[key] || key;
    },
  }),
}));

vi.mock("@/widgets/profile-header/ui/ProfileHeader.tsx", () => ({
  ProfileHeader: () => <div data-testid="mock-profile-header">Mock Profile Header</div>,
}));

vi.mock("@/entities/account/api/account-api.ts", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/entities/account/api/account-api.ts")>();
  return {
    ...actual,
    useGetMyAccountsQuery: vi.fn(),
    useTransferBetweenAccountsMutation: vi.fn(),
  };
});

vi.mock("@/entities/transaction/api/transaction.api.ts", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("@/entities/transaction/api/transaction.api.ts")
    >();
  return {
    ...actual,
    useGetTransactionsQuery: vi.fn(),
  };
});

vi.mock("@/shared/ui/InternalTransactions.tsx", () => ({
  default: ({ transactions }: { transactions: import("@/entities/transaction/model/transaction.types").TransactionResponse[] }) => (
    <div data-testid="internal-transactions">
      <p>Последние переводы</p>
      {transactions?.map((t) => (
        <div key={t.id} data-testid="transaction-item">
          <span>**** {String(t.targetAccountId || "").slice(-4)}</span>
          <span>{t.amount.toFixed(2)} {t.currency}</span>
        </div>
      ))}
    </div>
  ),
}));

const mockDispatch = vi.fn();
vi.mock("react-redux", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-redux")>();
  return {
    ...actual,
    useDispatch: () => mockDispatch,
  };
});

const mockUseGetMyAccountsQuery = vi.mocked(useGetMyAccountsQuery);
const mockUseGetTransactionsQuery = vi.mocked(useGetTransactionsQuery);
const mockUseTransferBetweenAccountsMutation = vi.mocked(
  useTransferBetweenAccountsMutation
);

describe("Тестирование UI и интеграции с API InternalTransferPage", () => {
  const mockRefetchAccounts = vi.fn();
  const mockRefetchTransactions = vi.fn();
  const mockTransferMutation = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    mockTransferMutation.mockImplementation(() => {
      const promise = Promise.resolve({});
      Object.assign(promise, { unwrap: () => Promise.resolve({}) });
      return promise;
    });

    mockUseTransferBetweenAccountsMutation.mockReturnValue([
      mockTransferMutation,
      { isLoading: false, reset: vi.fn() },
    ]);
  });

  it("1. Отображает индикаторы CircularProgress во время загрузки данных", () => {
    mockUseGetMyAccountsQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      refetch: mockRefetchAccounts,
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseGetTransactionsQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      refetch: mockRefetchTransactions,
    } as unknown as ReturnType<typeof useGetTransactionsQuery>);

    renderWithProviders(<InternalTransferPage />);

    const loaders = screen.getAllByRole("progressbar");
    expect(loaders.length).toBeGreaterThan(0);
  });

  it("2. Отображает Alert с текстом ошибки при сбое получения данных", () => {
    mockUseGetMyAccountsQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      refetch: mockRefetchAccounts,
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseGetTransactionsQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      refetch: mockRefetchTransactions,
    } as unknown as ReturnType<typeof useGetTransactionsQuery>);

    renderWithProviders(<InternalTransferPage />);

    expect(
      screen.getByText("Ошибка загрузки счетов, попробуйте позже")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Ошибка загрузки переводов, попробуйте позже")
    ).toBeInTheDocument();
  });

  it("3. Корректно рендерит заголовки страницы переводов и заголовки блоков 'Мои счета', 'Быстрые переводы' и 'Последние переводы' при успешном ответе сервера", () => {
    mockUseGetMyAccountsQuery.mockReturnValue({
      data: mockAccounts,
      isLoading: false,
      isError: false,
      refetch: mockRefetchAccounts,
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseGetTransactionsQuery.mockReturnValue({
      data: mockTransactions,
      isLoading: false,
      isError: false,
      refetch: mockRefetchTransactions,
    } as unknown as ReturnType<typeof useGetTransactionsQuery>);

    renderWithProviders(<InternalTransferPage />);

    expect(screen.getByText("Перевод между счетами")).toBeInTheDocument();
    expect(
      screen.getByText("Переводите деньги между своими счетами быстро и без комиссии")
    ).toBeInTheDocument();
    expect(screen.getByText("Мои счета")).toBeInTheDocument();
    expect(screen.getByText("Последние переводы")).toBeInTheDocument();
    expect(screen.getByText("Быстрые переводы")).toBeInTheDocument();
  });

  it("4. Успешный сценарий: корректный рендер заголовков шагов формы, форма валидирует ввод, отправляет корректные данные на сервер, диспатчит успешный тост и запускает обновление счетов в селекторах формы, блоках 'Мои счета' и 'Последние переводы'", async () => {
    const user = userEvent.setup();

    mockUseGetMyAccountsQuery.mockReturnValue({
      data: mockAccounts,
      isLoading: false,
      isError: false,
      refetch: mockRefetchAccounts,
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseGetTransactionsQuery.mockReturnValue({
      data: mockEmptyTransactions,
      isLoading: false,
      isError: false,
      refetch: mockRefetchTransactions,
    } as unknown as ReturnType<typeof useGetTransactionsQuery>);

    renderWithProviders(<InternalTransferPage />);

    expect(screen.getByText("Откуда")).toBeInTheDocument();
    expect(screen.getByText("Куда")).toBeInTheDocument();
    expect(screen.getByText("Сумма перевода")).toBeInTheDocument();
    expect(screen.getByText("Комментарий")).toBeInTheDocument();

    const amountInput = screen.getByPlaceholderText("0.00");
    await user.type(amountInput, "250");

    const messageInput = screen.getByPlaceholderText("Например: на накопления");
    await user.type(messageInput, "На новые кроссовки");

    const submitButton = screen.getByRole("button", { name: "Перевести" });
    expect(submitButton).not.toBeDisabled();

    await user.click(submitButton);

    await waitFor(() => {
      expect(mockTransferMutation).toHaveBeenCalledTimes(1);
      expect(mockTransferMutation).toHaveBeenCalledWith(
        expect.objectContaining({
          sourceAccountId: "ACC-4111",
          targetAccountId: "ACC-5222",
          amount: 250,
          currency: "RUB",
          message: "На новые кроссовки",
        })
      );
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "toast/showToast",
        payload: {
          message: "Средства успешно переведены!",
          type: ToastTypeEnum.Success,
        },
      })
    );

    expect(mockRefetchAccounts).toHaveBeenCalledTimes(1);
    expect(mockRefetchTransactions).toHaveBeenCalledTimes(1);
  });

  it("5. Негативный сценарий: При корректно введенных и отправленных данных, но при аварийном ответе API (ошибка сервера), страница перехватывает сбой, диспатчит тост с ошибкой и запускает обновление блоков с счетами", async () => {
    const user = userEvent.setup();

    mockUseGetMyAccountsQuery.mockReturnValue({
      data: mockAccounts,
      isLoading: false,
      isError: false,
      refetch: mockRefetchAccounts,
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseGetTransactionsQuery.mockReturnValue({
      data: mockEmptyTransactions,
      isLoading: false,
      isError: false,
      refetch: mockRefetchTransactions,
    } as unknown as ReturnType<typeof useGetTransactionsQuery>);

    mockTransferMutation.mockImplementation(() => {
      const serverError = new Error("Недостаточно средств");
      const promise = Promise.reject(serverError);
      Object.assign(promise, { unwrap: () => Promise.reject(serverError) });
      return promise;
    });

    renderWithProviders(<InternalTransferPage />);

    const amountInput = screen.getByPlaceholderText("0.00");
    await user.type(amountInput, "1000");

    const submitButton = screen.getByRole("button", { name: "Перевести" });
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toast/showToast",
          payload: {
            message: "Произошла ошибка перевода! Error: Недостаточно средств",
            type: ToastTypeEnum.Error,
          },
        })
      );
    });

    expect(mockRefetchAccounts).toHaveBeenCalledTimes(1);
    expect(mockRefetchTransactions).toHaveBeenCalledTimes(1);
  });

  it("6. Отображение контента: успешно выводит список транзакций в блоке 'Последние переводы' при корректных данных от API", () => {
    mockUseGetMyAccountsQuery.mockReturnValue({
      data: mockAccounts,
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseGetTransactionsQuery.mockReturnValue({
      data: mockTransactions,
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
    } as unknown as ReturnType<typeof useGetTransactionsQuery>);

    renderWithProviders(<InternalTransferPage />);

    const transactionsBlock = screen.getByTestId("internal-transactions");

    const items = within(transactionsBlock).getAllByTestId("transaction-item");
    expect(items.length).toBe(1);

    expect(within(transactionsBlock).getByText("**** 5222")).toBeInTheDocument();

    expect(within(transactionsBlock).getByText("150.00 RUB")).toBeInTheDocument();
  });
});
