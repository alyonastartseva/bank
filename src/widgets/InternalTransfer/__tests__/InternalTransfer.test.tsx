import { describe, it, expect, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/shared/test/renderWithProviders.tsx";
import InternalTransfer from "../InternalTransfer";
import type { Account } from "@/entities/account/model/types.ts";
import { mockAccounts } from "@/pages/internal-transfer/__tests__/constants";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "a2a.internalTransfer.from": "Откуда",
        "a2a.internalTransfer.to": "Куда",
        "a2a.internalTransfer.amount": "Сумма перевода",
        "a2a.internalTransfer.message": "Комментарий",
        "a2a.internalTransfer.messagePlaceholder": "Например: на накопления",
        "a2a.transactionSubmit": "Перевести",
        "a2a.available": "Доступно",
        "a2a.transactionSubmitting": "Переводим...",
      };
      return translations[key] || key;
    },
  }),
}));

describe("Тестирование UI виджета формы InternalTransfer", () => {
  it("1. Валидация суммы перевода: кнопка 'Перевести' остается заблокированной, если сумма перевода равна 0 или пустая и корректно реагирует, при нижних граничных значениях", async () => {
    const user = userEvent.setup();
    const mockSubmitHandler = vi.fn();

    renderWithProviders(
      <InternalTransfer
        accounts={mockAccounts.content}
        isSubmitting={false}
        submitHandler={mockSubmitHandler}
      />
    );

    const submitButton = screen.getByRole("button", { name: "Перевести" });

    expect(submitButton).toBeDisabled();

    const amountInput = screen.getByPlaceholderText("0.00");
    await user.type(amountInput, "0");

    expect(submitButton).toBeDisabled();
    expect(mockSubmitHandler).not.toHaveBeenCalled();

    await user.clear(amountInput);

    await user.type(amountInput, "0.01");

    expect(submitButton).not.toBeDisabled();
    await user.click(submitButton);

    expect(mockSubmitHandler).toHaveBeenCalledTimes(1);

  });

  it("2. Валидация суммы перевода: кнопка 'Перевести' остается заблокированной, если сумма превышает доступный баланс счета списания и корректо реагирует при верхних граничных значениях", async () => {
    const user = userEvent.setup();
    const mockSubmitHandler = vi.fn();

    renderWithProviders(
      <InternalTransfer
        accounts={mockAccounts.content}
        isSubmitting={false}
        submitHandler={mockSubmitHandler}
      />
    );

    const amountInput = screen.getByPlaceholderText("0.00");

    const submitButton = screen.getByRole("button", { name: "Перевести" });

    await user.type(amountInput, "6000");

    expect(submitButton).toBeDisabled();
    expect(mockSubmitHandler).not.toHaveBeenCalled();

    await user.clear(amountInput);

    await user.type(amountInput, "5000.01");

    expect(submitButton).toBeDisabled();
    expect(mockSubmitHandler).not.toHaveBeenCalled();

    await user.clear(amountInput);

    await user.type(amountInput, "4999.99");

    expect(submitButton).not.toBeDisabled();

    await user.click(submitButton);

    expect(mockSubmitHandler).toHaveBeenCalledTimes(1);
  });

  it("3. Опциональное поле: успешно вызывает обработчик отправки, при корректно введенных данных, но с пустой строкой в message, если комментарий не заполнен", async () => {
    const user = userEvent.setup();
    const mockSubmitHandler = vi.fn();

    renderWithProviders(
      <InternalTransfer
        accounts={mockAccounts.content}
        isSubmitting={false}
        submitHandler={mockSubmitHandler}
      />
    );

    const amountInput = screen.getByPlaceholderText("0.00");
    await user.type(amountInput, "250");

    const submitButton = screen.getByRole("button", { name: "Перевести" });
    expect(submitButton).not.toBeDisabled();

    await user.click(submitButton);

    expect(mockSubmitHandler).toHaveBeenCalledTimes(1);
    expect(mockSubmitHandler).toHaveBeenCalledWith(
      expect.objectContaining({
        sourceAccountId: "ACC-4111",
        targetAccountId: "ACC-5222",
        amount: 250,
        currency: "RUB",
        message: "",
      })
    );
  });

  it("4. Фильтрация счетов: исключает выбранный счет зачисления из списка списания и наоборот, предотвращая перевод на самого себя", async () => {
    const user = userEvent.setup();
    const mockSubmitHandler = vi.fn();

    renderWithProviders(
      <InternalTransfer
        accounts={mockAccounts.content}
        isSubmitting={false}
        submitHandler={mockSubmitHandler}
      />
    );

    const fromStageContainer = screen.getByText("Откуда").parentElement?.parentElement;

    const fromSelectButton = within(fromStageContainer!).getByRole("button", {
      name: /4111/,
    });
    await user.click(fromSelectButton);

    const fromCollapseContainer = fromStageContainer!.querySelector(".MuiCollapse-root");

    const fromDropdownButtons = within(fromCollapseContainer as HTMLElement).queryAllByRole(
      "button"
    );

    const forbiddenOptionInFrom = fromDropdownButtons.find((element) =>
      element.textContent?.includes("5222")
    );

    expect(forbiddenOptionInFrom).toBeUndefined();

    await user.click(fromSelectButton);

    const toStageContainer = screen.getByText("Куда").parentElement?.parentElement;

    const toSelectButton = within(toStageContainer!).getByRole("button", {
      name: /5222/,
    });

    await user.click(toSelectButton);

    const toCollapseContainer = toStageContainer!.querySelector(".MuiCollapse-root");

    const toDropdownButtons = within(toCollapseContainer as HTMLElement).queryAllByRole(
      "button"
    );

    const forbiddenOptionInTo = toDropdownButtons.find((element) =>
      element.textContent?.includes("4111")
    );

    expect(forbiddenOptionInTo).toBeUndefined();

  });

  it("5. Состояние отправки: блокирует кнопку 'Перевести' и меняет её текст на 'Переводим...' после нажатия", () => {
    const mockSubmitHandler = vi.fn();

    renderWithProviders(
      <InternalTransfer
        accounts={mockAccounts.content}
        isSubmitting={true}
        submitHandler={mockSubmitHandler}
      />
    );

    const submittingButton = screen.getByRole("button", { name: "Переводим..." });

    expect(submittingButton).toBeDisabled();
  });

  it("6. Изменение доступных средств под инпутом 'Сумма перевода': изменяет значение в строке 'Доступно' при переключении счета списания", async () => {
    const user = userEvent.setup();
    const mockSubmitHandler = vi.fn();

    const mockThreeAccounts: Account[] = [
      ...mockAccounts.content,
      {
        id: "3",
        accountId: 103,
        externalId: "ACC-6333",
        accountNumber: "6333",
        userId: 1,
        initialBalance: 350,
        balance: 350.00,
        currency: "RUB",
        status: "active" as const,
        createdAt: "",
      },
    ];

    renderWithProviders(
      <InternalTransfer
        accounts={mockThreeAccounts}
        isSubmitting={false}
        submitHandler={mockSubmitHandler}
      />
    );

    const availableTextNode = screen.getByText(/Доступно/);
    expect(availableTextNode.parentElement).toHaveTextContent("5000.00");

    const fromStageContainer = screen.getByText("Откуда").parentElement?.parentElement;

    const fromSelectButton = within(fromStageContainer!).getByRole("button", {
      name: /4111/,
    });
    await user.click(fromSelectButton);

    const fromCollapseContainer = fromStageContainer!.querySelector(".MuiCollapse-root");

    const fromTargetDropdownButton = within(fromCollapseContainer as HTMLElement).getByRole(
      "button", { name: /6333/, }
    );

    await user.click(fromTargetDropdownButton);

    const newAvailableTextNode = screen.getByText(/Доступно/);
    expect(newAvailableTextNode.parentElement).toHaveTextContent("350.00");
  });
});
