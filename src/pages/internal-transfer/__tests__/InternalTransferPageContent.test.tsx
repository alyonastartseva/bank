import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import { renderWithProviders } from "@/shared/test/renderWithProviders.tsx";
import {
  useGetMyAccountsQuery,
  useTransferBetweenAccountsMutation,
} from "@/entities/account/api/account-api.ts";
import { useGetTransactionsQuery } from "@/entities/transaction/api/transaction.api.ts";
import type { TransactionResponse } from "@/entities/transaction/model/transaction.types";
import InternalTransferPage from "../InternalTransferPage";
import { mockAccounts, mockTransactions } from "./constants";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "a2a.title": "Перевод между счетами",
        "a2a.subtitle": "Переводите деньги между своими счетами быстро и без комиссии",
        "a2a.myAccounts": "Мои счета",
        "a2a.lastTransactions": "Последние переводы",
        "a2a.fastTransfers.title": "Быстрые переводы",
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
  default: ({ transactions }: { transactions: TransactionResponse[] }) => (
    <div data-testid="internal-transactions">
      <p>Последние переводы</p>
      {transactions?.map((t) => (
        <div key={t.id} data-testid="transaction-item">
          <span>**** {String(t.targetAccountId || "").slice(-4)}</span>
          <span>
            {t.amount.toFixed(2)} {t.currency}
          </span>
        </div>
      ))}
    </div>
  ),
}));

const mockUseGetMyAccountsQuery = vi.mocked(useGetMyAccountsQuery);
const mockUseGetTransactionsQuery = vi.mocked(useGetTransactionsQuery);
const mockUseTransferBetweenAccountsMutation = vi.mocked(
  useTransferBetweenAccountsMutation
);

describe("Тестирование контента и отображения UI InternalTransferPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockUseTransferBetweenAccountsMutation.mockReturnValue([
      vi.fn(),
      { isLoading: false, reset: vi.fn() },
    ]);
  });

  it("1. Корректно рендерит заголовки страницы переводов и заголовки блоков 'Мои счета', 'Быстрые переводы' и 'Последние переводы' при успешном ответе сервера", () => {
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

    expect(screen.getByText("Перевод между счетами")).toBeInTheDocument();
    expect(
      screen.getByText("Переводите деньги между своими счетами быстро и без комиссии")
    ).toBeInTheDocument();
    expect(screen.getByText("Мои счета")).toBeInTheDocument();
    expect(screen.getByText("Последние переводы")).toBeInTheDocument();
    expect(screen.getByText("Быстрые переводы")).toBeInTheDocument();
  });

  it("2. Отображение контента: успешно выводит список транзакций в блоке 'Последние переводы' при корректных данных от API", () => {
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
