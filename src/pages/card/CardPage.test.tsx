import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import CardPage from "./CardPage";
import { useGetCardByIdQuery } from "@/entities/card/api/card-api";
import { useParams } from "react-router-dom";

vi.mock("@/entities/card/api/card-api", () => ({
  useGetCardByIdQuery: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useParams: vi.fn(),
    Outlet: () => <div data-testid="card-outlet" />,
  };
});

const mockUseGetCardByIdQuery = vi.mocked(useGetCardByIdQuery);
const mockUseParams = vi.mocked(useParams);

const card = {
  cardId: "card-1",
  accountId: "account-1",
  maskedPan: "**** **** **** 1234",
  last4: "1234",
  holderName: "IVAN IVANOV",
  expiryMonth: 5,
  expiryYear: 2030,
  status: "ACTIVE" as const,
  type: "DEBIT" as const,
  paymentSystem: "VISA",
  createdAt: "2026-01-01T00:00:00Z",
};

describe("CardPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockUseParams.mockReturnValue({
      cardId: "card-1",
    });

    mockUseGetCardByIdQuery.mockReturnValue({
      data: card,
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useGetCardByIdQuery>);
  });

  it("отображает загруженную карту и вложенный контент", () => {
    render(<CardPage />);

    expect(
      screen.getByText("Card widget with card id: card-1 will be here.")
    ).toBeInTheDocument();

    expect(screen.getByTestId("card-outlet")).toBeInTheDocument();
  });

  it("показывает сообщение, если cardId отсутствует", () => {
    mockUseParams.mockReturnValue({});

    render(<CardPage />);

    expect(screen.getByText("cardId required!")).toBeInTheDocument();
    expect(mockUseGetCardByIdQuery).toHaveBeenCalledWith("", { skip: true });
  });

  it("показывает индикатор загрузки", () => {
    mockUseGetCardByIdQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as unknown as ReturnType<typeof useGetCardByIdQuery>);

    render(<CardPage />);

    expect(screen.getByRole("progressbar")).toBeInTheDocument();

    expect(
      screen.queryByText("Card widget with card id: card-1 will be here.")
    ).not.toBeInTheDocument();
  });

  it("показывает ошибку при сбое получения карты", () => {
    mockUseGetCardByIdQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as unknown as ReturnType<typeof useGetCardByIdQuery>);

    render(<CardPage />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "something wrong with getting card by cardId"
    );

    expect(
      screen.queryByText("Card widget with card id: card-1 will be here.")
    ).not.toBeInTheDocument();
  });
});