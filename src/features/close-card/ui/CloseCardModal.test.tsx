import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CloseCardModal } from "./CloseCardModal";
import { useCloseCardMutation } from "@/entities/card/api/card-api";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "infoCard.closeCard.modalTitle": "Закрыть карту?",
        "infoCard.closeCard.modalDescription":
          "Карта будет закрыта навсегда.",
        "infoCard.closeCard.cancel": "Отмена",
        "infoCard.closeCard.confirm": "Да, закрыть",
        "infoCard.closeCard.success": "Карта успешно закрыта",
        "infoCard.closeCard.errors.404":
          "Карта не найдена или принадлежит другому пользователю.",
        "infoCard.closeCard.errors.409": "Карта уже закрыта.",
        "infoCard.closeCard.errors.default":
          "Произошла ошибка при закрытии карты. Попробуйте позже.",
      };

      return translations[key] ?? key;
    },
  }),
}));

vi.mock("@/entities/card/api/card-api", () => ({
  useCloseCardMutation: vi.fn(),
}));

const mockUseCloseCardMutation = vi.mocked(useCloseCardMutation);

describe("CloseCardModal", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("закрывает карту и показывает сообщение об успехе", async () => {
    const user = userEvent.setup();
    const closeCard = vi.fn();
    const onClose = vi.fn();
    const onSuccess = vi.fn();

    const response = {
      cardId: "card-1",
      status: "CLOSED" as const,
      updatedAt: "2026-01-03T12:00:00Z",
    };

    const mutationResult = Promise.resolve(response);

    Object.assign(mutationResult, {
      unwrap: () => Promise.resolve(response),
    });

    closeCard.mockReturnValue(mutationResult);

    mockUseCloseCardMutation.mockReturnValue([
      closeCard,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useCloseCardMutation>);

    render(
      <CloseCardModal
        open
        cardId="card-1"
        onClose={onClose}
        onSuccess={onSuccess}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Да, закрыть" })
    );

    await waitFor(() => {
      expect(closeCard).toHaveBeenCalledWith("card-1");
    });

    expect(
      await screen.findByText("Карта успешно закрыта")
    ).toBeInTheDocument();

    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("показывает ошибку 404, если карта не найдена", async () => {
    const user = userEvent.setup();
    const error = { status: 404 };

    const closeCard = vi.fn().mockReturnValue({
      unwrap: () => Promise.reject(error),
    });

    mockUseCloseCardMutation.mockReturnValue([
      closeCard,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useCloseCardMutation>);

    vi.spyOn(console, "error").mockImplementation(() => undefined);

    render(
      <CloseCardModal
        open
        cardId="card-404"
        onClose={vi.fn()}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Да, закрыть" })
    );

    expect(
      await screen.findByText(
        "Карта не найдена или принадлежит другому пользователю."
      )
    ).toBeInTheDocument();

    expect(closeCard).toHaveBeenCalledWith("card-404");
  });

  it("показывает ошибку 409, если карта уже закрыта", async () => {
    const user = userEvent.setup();
    const error = { status: 409 };

    const closeCard = vi.fn().mockReturnValue({
      unwrap: () => Promise.reject(error),
    });

    mockUseCloseCardMutation.mockReturnValue([
      closeCard,
      { isLoading: false },
    ] as unknown as ReturnType<typeof useCloseCardMutation>);

    vi.spyOn(console, "error").mockImplementation(() => undefined);

    render(
      <CloseCardModal
        open
        cardId="card-409"
        onClose={vi.fn()}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Да, закрыть" })
    );

    expect(
      await screen.findByText("Карта уже закрыта.")
    ).toBeInTheDocument();

    expect(closeCard).toHaveBeenCalledWith("card-409");
  });
});