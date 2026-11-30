import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter, useNavigate } from "react-router-dom";
import MyCardsPage from "./MyCardsPage";
import { useGetMyCardsQuery } from "@/entities/card/api/card-api";
import { useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import { AppRoutes } from "@/shared/config/routes";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "addNewCard.addButton": "Добавить карту",
        "cards.loadError": "Не удалось загрузить карты",
        "cards.empty": "Карт пока нет",
      };

      return translations[key] ?? key;
    },
  }),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

vi.mock("@/entities/card/api/card-api", () => ({
  useGetMyCardsQuery: vi.fn(),
}));

vi.mock("@/entities/account/api/account-api", () => ({
  useGetMyAccountsQuery: vi.fn(),
}));

vi.mock("@/widgets/card/CardComponent", () => ({
  default: ({ card }: { card: { number: string; holder: string } }) => (
    <div data-testid="card-component">
      {card.number} — {card.holder}
    </div>
  ),
}));

vi.mock("@/widgets/monthly-limit", () => ({
  MonthlyLimit: () => <div data-testid="monthly-limit" />,
}));

vi.mock("@/widgets/transaction-latest", () => ({
  TransactionLatest: () => <div data-testid="transaction-latest" />,
}));

vi.mock("@/widgets/transaction-list/RecentTransactions", () => ({
  RecentTransactions: () => <div data-testid="recent-transactions" />,
}));

vi.mock("@/widgets/card-limits/CardLimits", () => ({
  CardLimits: () => <div data-testid="card-limits" />,
}));

vi.mock("@/widgets/CardSettings/CardSettings", () => ({
  default: () => <div data-testid="card-settings" />,
}));

vi.mock("@/shared/ui/decorative-ellipse/DecorativeEllipse", () => ({
  DecorativeEllipse: () => <div data-testid="decorative-ellipse" />,
}));

const mockUseGetMyCardsQuery = vi.mocked(useGetMyCardsQuery);
const mockUseGetMyAccountsQuery = vi.mocked(useGetMyAccountsQuery);
const mockUseNavigate = vi.mocked(useNavigate);

describe("MyCardsPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockUseNavigate.mockReturnValue(vi.fn());

    mockUseGetMyAccountsQuery.mockReturnValue({
      data: {
        content: [],
      },
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);
  });

  it("отображает загруженную карту", () => {
    mockUseGetMyCardsQuery.mockReturnValue({
      data: {
        content: [
          {
            cardId: "card-1",
            accountId: "account-1",
            maskedPan: "**** **** **** 1234",
            last4: "1234",
            holderName: "IVAN IVANOV",
            expiryMonth: 5,
            expiryYear: 2030,
            status: "ACTIVE",
            type: "DEBIT",
            paymentSystem: "VISA",
            createdAt: "2026-01-01T00:00:00Z",
          },
        ],
      },
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useGetMyCardsQuery>);

    render(
      <BrowserRouter>
        <MyCardsPage />
      </BrowserRouter>
    );

    expect(screen.getByTestId("card-component")).toHaveTextContent(
      "**** **** **** 1234"
    );

    expect(screen.getByTestId("card-component")).toHaveTextContent(
      "IVAN IVANOV"
    );

    expect(
      screen.getByRole("button", { name: "Добавить карту" })
    ).toBeInTheDocument();
  });

  it("показывает сообщение, если карт нет", () => {
    mockUseGetMyCardsQuery.mockReturnValue({
      data: {
        content: [],
      },
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useGetMyCardsQuery>);

    render(
      <BrowserRouter>
        <MyCardsPage />
      </BrowserRouter>
    );

    expect(screen.getByText("Карт пока нет")).toBeInTheDocument();
    expect(screen.queryByTestId("card-component")).not.toBeInTheDocument();
  });

  it("показывает ошибку при сбое загрузки карт", () => {
    mockUseGetMyCardsQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as unknown as ReturnType<typeof useGetMyCardsQuery>);

    render(
      <BrowserRouter>
        <MyCardsPage />
      </BrowserRouter>
    );

    expect(
      screen.getByText("Не удалось загрузить карты")
    ).toBeInTheDocument();

    expect(screen.queryByTestId("card-component")).not.toBeInTheDocument();
  });

  it("показывает индикатор загрузки", () => {
    mockUseGetMyCardsQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as unknown as ReturnType<typeof useGetMyCardsQuery>);

    render(
      <BrowserRouter>
        <MyCardsPage />
      </BrowserRouter>
    );

    expect(screen.getAllByRole("progressbar").length).toBeGreaterThan(0);
    expect(screen.queryByTestId("card-component")).not.toBeInTheDocument();
  });

  it("переходит на страницу добавления карты", async () => {
    const navigate = vi.fn();

    mockUseNavigate.mockReturnValue(navigate);

    mockUseGetMyCardsQuery.mockReturnValue({
      data: {
        content: [],
      },
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useGetMyCardsQuery>);

    render(
      <BrowserRouter>
        <MyCardsPage />
      </BrowserRouter>
    );

    await screen
      .getByRole("button", { name: "Добавить карту" })
      .click();

    expect(navigate).toHaveBeenCalledWith(AppRoutes.ADD_NEW_CARD);
  });
});