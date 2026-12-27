import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Card } from "@/entities/card/model/types";
import CardDetailsPage from "../CardDetailsPage";

const { useAccounts, useTransactions, refetch } = vi.hoisted(() => ({
    useAccounts: vi.fn(),
    useTransactions: vi.fn(),
    refetch: vi.fn(),
}));

vi.mock("@/entities/account/api/account-api", () => ({
    useGetMyAccountsQuery: useAccounts,
}));

vi.mock("@/entities/transaction/api/transaction.api", () => ({
    useGetTransactionsQuery: useTransactions,
}));

vi.mock("react-i18next", () => ({
    useTranslation: () => ({ t: (key: string) => key }),
}));

const card: Card = {
    cardId: "card-1",
    accountId: "account-2",
    maskedPan: "**** **** **** 7852",
    last4: "7852",
    holderName: "Test Holder",
    expiryMonth: 12,
    expiryYear: 2028,
    status: "ACTIVE",
    type: "DEBIT",
    paymentSystem: "VISA",
    createdAt: "2026-01-01T00:00:00Z",
};

const accounts = [
    { externalId: "account-1", currency: "USD" },
    { externalId: "account-2", currency: "EUR" },
];

const transaction = {
    id: "tx-1",
    amount: 25,
    currency: "EUR",
    description: "Coffee shop",
};

const setTransactions = (state: object = {}) =>
    useTransactions.mockReturnValue({
    data: { content: [transaction] },
    isLoading: false,
    isError: false,
    error: undefined,
    refetch,
    ...state,
});

const Location = () => <div data-testid="location">{useLocation().pathname}</div>;

const renderPage = () =>
    render(
        <MemoryRouter initialEntries={["/card/card-1"]}>
        <Routes>
        <Route path="/card/:cardId" element={<Outlet context={card} />}>
        <Route index element={<CardDetailsPage />} />
        </Route>
        <Route path="*" element={null} />
        </Routes>
        <Location />
        </MemoryRouter>
);

const location = () => screen.getByTestId("location").textContent;


describe("Тесты для страницы CardDetailsPage", () => {

    beforeEach(() => {
        vi.clearAllMocks();
        useAccounts.mockReturnValue({ data: { content: accounts } });
        setTransactions();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("1. Отображает все секции страницы", () => {
        renderPage();

        expect(screen.getByText("transactionLatest.title")).toBeInTheDocument();
        expect(screen.getByText("monthlyLimit.title")).toBeInTheDocument();
        expect(screen.getByText("cardLimits.title")).toBeInTheDocument();
        expect(screen.getByText("cardSettings.title")).toBeInTheDocument();
        expect(screen.getAllByText(/transactionItem\.name\.Coffee shop/)).toHaveLength(2);
    });

    it("2. Запрашивает последние транзакции по счёту карты", () => {
        renderPage();

        expect(useTransactions).toHaveBeenCalledWith({
            page: 0,
            size: 5,
            accountId: "account-2",
        });
    });

    it("3. Ограничивает список недавних транзакций тремя записями", () => {
        renderPage();

        expect(useTransactions).toHaveBeenCalledWith({
            page: 0,
            size: 3,
            accountId: "account-2",
        });
        });

    it("4. Показывает лимиты в валюте счёта карты", () => {
        renderPage();

        expect(screen.getAllByText(/cardLimits\.limit .*EUR/)).toHaveLength(3);
        expect(screen.queryByText(/USD/)).not.toBeInTheDocument();
    });

    it("5. Берёт валюту первого счёта, если счёт карты не найден", () => {
        useAccounts.mockReturnValue({ data: { content: [accounts[0]] } });
        renderPage();

        expect(screen.getAllByText(/cardLimits\.limit .*USD/)).toHaveLength(3);
    });

    it("6. Отображает лимиты без валюты, пока счета не загружены", () => {
        useAccounts.mockReturnValue({ data: undefined });
        renderPage();

        expect(screen.getAllByText(/cardLimits\.limit/)).toHaveLength(3);
        expect(screen.queryByText(/USD|EUR|undefined/)).not.toBeInTheDocument();
    });

    it("7. Показывает состояние загрузки транзакций", () => {
        setTransactions({ data: undefined, isLoading: true });
        renderPage();

        expect(screen.getByText("transactionLatest.loading")).toBeInTheDocument();
        expect(screen.getByText("common.loading")).toBeInTheDocument();
    });

    it("8. Показывает ошибки и повторяет запрос", () => {
        setTransactions({ data: undefined, isError: true, error: { status: 500 } });
        renderPage();

        expect(screen.getByText("transactionLatest.errorMessage")).toBeInTheDocument();
        expect(screen.getByText("transaction.loadError")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "common.retry" }));
        expect(refetch).toHaveBeenCalledTimes(1);
    });

    it("9. Показывает пустое состояние, если транзакций нет", () => {
        setTransactions({ data: { content: [] } });
        renderPage();

        expect(screen.getByText("transactionLatest.empty")).toBeInTheDocument();
        expect(screen.getByText("transaction.empty")).toBeInTheDocument();
    });

    it("10. Открывает историю транзакций из блока последних транзакций", () => {
        renderPage();

        fireEvent.click(screen.getByRole("button", { name: "transactionLatest.seeAll" }));

        expect(location()).toBe("/transaction-history");
    });


    it("11. Скрывает заголовок недавних транзакций на мобильном устройстве", () => {
        renderPage();

        expect(screen.queryByText("recentTransactions.title")).not.toBeInTheDocument();
    });

    it("12. Открывает управление текущей картой", () => {
        renderPage();

        fireEvent.click(screen.getByText("cardSettings.cardManagement.primary"));

        expect(location()).toBe("/card/card-1/card-management");
    });

    it("13. Обновляет месячный лимит при перемещении слайдера", () => {
        renderPage();
        
        const slider = screen.getByRole("slider");
        expect(slider).toHaveAttribute("aria-valuenow", "4600");

        fireEvent.change(slider, { target: { value: "4700" } });

        expect(screen.getByText(/monthlyLimit\.amount/).textContent).toContain(
        `$${(4700).toLocaleString()}`
        );
    });
});