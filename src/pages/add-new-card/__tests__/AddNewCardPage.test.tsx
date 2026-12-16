import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter, useNavigate } from "react-router-dom";
import AddNewCardPage from "@/pages/add-new-card/AddNewCardPage";
import * as cardForm from "@/features/add-card/model/useCardForm";
import { useGetMyAccountsQuery } from "@/entities/account/api/account-api";
import { useIssueCardMutation } from "@/entities/card/api/card-api";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "addNewCard.addButton": "Добавить карту",
        "addNewCard.cancelButton": "Отмена",
        "addNewCard.cardholderNamePlaceholder": "Татьяна Миронюк",
        "addNewCard.cardNumber": "Номер карты",
        "addNewCard.expiryDate": "Срок действия",
        "addNewCard.CVV": "4-значный CVV",
        "addNewCard.cardAdded": "Карта добавлена",
        "common.loading": "Загрузка...",
        "errors.createAccountFailed": "Ошибка при создании счета",
        "errors.maxAccountsReached": "Достигнуто максимальное количество счетов (5)",
        "errors.accountNotOwned": "Счёт принадлежит другому пользователю",
        "errors.accountNotFound": "Счёт не найден",
        "errors.idempotencyConflict": "Конфликт запроса",
        "accountsManagement.balance": "Баланс",
      };
      return translations[key] || key;
    },
    i18n: { language: "ru", changeLanguage: vi.fn() },
  }),
}));

vi.mock("@/entities/account/api/account-api", () => ({
  useGetMyAccountsQuery: vi.fn(),
}));

vi.mock("@/entities/card/api/card-api", () => ({
  useIssueCardMutation: vi.fn(),
}));

vi.mock("@/features/add-card/model/useCardForm", () => ({
  useCardForm: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const mockUseGetMyAccountsQuery = vi.mocked(useGetMyAccountsQuery);
const mockUseIssueCardMutation = vi.mocked(useIssueCardMutation);
const mockUseCardForm = vi.mocked(cardForm.useCardForm);
const mockUseNavigate = vi.mocked(useNavigate);

describe("AddNewCardPage", () => {
  const mockIssueCard = vi.fn();
  const mockSubmitForm = vi.fn();
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    mockUseGetMyAccountsQuery.mockReturnValue({
      data: {
        content: [{ externalId: "test-account-id" }],
      },
    } as unknown as ReturnType<typeof useGetMyAccountsQuery>);

    mockUseIssueCardMutation.mockReturnValue([
      mockIssueCard,
      { isLoading: false, reset: vi.fn() },
    ] as unknown as ReturnType<typeof useIssueCardMutation>);

    mockUseNavigate.mockReturnValue(mockNavigate);

    mockUseCardForm.mockReturnValue({
      formData: {
        cardholderName: "Test User",
      },
      errors: {},
      handleChange: vi.fn(),
      submitForm: mockSubmitForm,
    });
  });

  it("выпускает карту для счёта и показывает сообщение об успехе", async () => {
    const user = userEvent.setup();
    const mockData = {
      cardId: "card-123",
      accountId: "test-account-id",
      maskedPan: "**** **** **** 1111",
      last4: "1111",
      holderName: "Test User",
      expiryMonth: 12,
      expiryYear: 2030,
      status: "ACTIVE",
      type: "DEBIT",
      paymentSystem: "VISA",
      createdAt: "2026-01-01T00:00:00Z",
    };

    const createSuccess = () => {
      const promise = Promise.resolve(mockData);
      Object.assign(promise, { unwrap: () => Promise.resolve(mockData) });
      return promise;
    };
    mockIssueCard.mockImplementation(createSuccess);

    mockSubmitForm.mockImplementation((callback) => {
      callback({
        cardholderName: "Test User",
      });
    });

    render(
      <BrowserRouter>
        <AddNewCardPage />
      </BrowserRouter>
    );

    await user.click(screen.getByRole("button", { name: /Добавить карту/i }));

    await waitFor(() => {
      expect(mockIssueCard).toHaveBeenCalledWith({
        body: {
          accountId: "test-account-id",
          holderName: "Test User",
        },
        idempotencyKey: expect.any(String),
      });
    });

    expect(await screen.findByText("Карта добавлена")).toBeInTheDocument();
  });

  it("показывает ошибку 409 при конфликте запроса", async () => {
    const user = userEvent.setup();
    const error = { status: 409 };

    const createError = () => {
      const promise = Promise.reject(error);
      Object.assign(promise, { unwrap: () => Promise.reject(error) });
      return promise;
    };
    mockIssueCard.mockImplementation(createError);

    mockSubmitForm.mockImplementation((callback) => {
      callback({
        cardholderName: "Test User",
      });
    });

    render(
      <BrowserRouter>
        <AddNewCardPage />
      </BrowserRouter>
    );

    await user.click(screen.getByRole("button", { name: /Добавить карту/i }));

    await waitFor(() => {
      expect(screen.getByText("Конфликт запроса")).toBeInTheDocument();
    });
  });

  it("показывает ошибку 404 (пользователь не найден)", async () => {
    const user = userEvent.setup();
    const error = { status: 404 };

    const createError = () => {
      const promise = Promise.reject(error);
      Object.assign(promise, { unwrap: () => Promise.reject(error) });
      return promise;
    };
    mockIssueCard.mockImplementation(createError);

    mockSubmitForm.mockImplementation((callback) => {
      callback({
        cardholderName: "Test User",
      });
    });

    render(
      <BrowserRouter>
        <AddNewCardPage />
      </BrowserRouter>
    );

    await user.click(screen.getByRole("button", { name: /Добавить карту/i }));

    await waitFor(() => {
      expect(screen.getByText("Счёт не найден")).toBeInTheDocument();
    });
  });
});
