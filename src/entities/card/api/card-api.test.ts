// @vitest-environment node

import { configureStore } from "@reduxjs/toolkit";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { cardApi } from "./card-api";
import { baseApi } from "@/shared/api/baseApi";
import type { IssueCardResponse, PageCardResponse } from "../model/types";

const { createApi, fetchBaseQuery } = await vi.hoisted(
  async () => await import("@reduxjs/toolkit/query/react")
);

vi.mock("@/shared/api/baseApi", () => ({
  baseApi: createApi({
    reducerPath: "cardTestApi",
    baseQuery: fetchBaseQuery({
      baseUrl: "http://localhost",
    }),
    tagTypes: ["Card"],
    endpoints: () => ({}),
  }),
}));

const CARDS_URL = "http://localhost/api/cards";

const cardsPage: PageCardResponse = {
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
  totalPages: 1,
  totalElements: 1,
  size: 20,
  number: 0,
};

const createTestStore = () =>
  configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });

const server = setupServer();

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

describe("Card API", () => {
  it("возвращает ошибку, если карта не найдена при закрытии", async () => {
    const cardId = "missing-card";

    server.use(
      http.post(`${CARDS_URL}/${cardId}/close`, () =>
        HttpResponse.json(
          { message: "Card not found" },
          { status: 404 }
        )
      )
    );

    const store = createTestStore();

    const result = await store.dispatch(
      cardApi.endpoints.closeCard.initiate(cardId)
    );

    expect(result).toHaveProperty("error");
    expect("error" in result && result.error).toMatchObject({
      status: 404,
      data: {
        message: "Card not found",
      },
    });
  });

  it("закрывает карту по идентификатору", async () => {
    const cardId = "card-1";

    const closeResponse = {
      cardId,
      status: "CLOSED" as const,
      updatedAt: "2026-01-03T12:00:00Z",
    };

    server.use(
      http.post(`${CARDS_URL}/${cardId}/close`, ({ request }) => {
        expect(request.method).toBe("POST");

        return HttpResponse.json(closeResponse);
      })
    );

    const store = createTestStore();

    const result = await store
      .dispatch(cardApi.endpoints.closeCard.initiate(cardId))
      .unwrap();

    expect(result).toEqual(closeResponse);
  });

  it("возвращает ошибку при конфликте выпуска карты", async () => {
    server.use(
      http.post(CARDS_URL, () =>
        HttpResponse.json(
          { message: "Card issuance conflict" },
          { status: 409 }
        )
      )
    );

    const store = createTestStore();

    const result = await store.dispatch(
      cardApi.endpoints.issueCard.initiate({
        body: {
          accountId: "account-1",
          holderName: "IVAN IVANOV",
        },
        idempotencyKey: "issue-card-operation-2",
      })
    );

    expect(result).toHaveProperty("error");
    expect("error" in result && result.error).toMatchObject({
      status: 409,
      data: {
        message: "Card issuance conflict",
      },
    });
  });

  it("выпускает карту и передаёт Idempotency-Key", async () => {
    const body = {
      accountId: "account-1",
      holderName: "IVAN IVANOV",
    };

    const idempotencyKey = "issue-card-operation-1";

    const issuedCard: IssueCardResponse = {
      cardId: "card-2",
      accountId: "account-1",
      maskedPan: "**** **** **** 5678",
      last4: "5678",
      holderName: "IVAN IVANOV",
      expiryMonth: 12,
      expiryYear: 2031,
      status: "ACTIVE",
      type: "DEBIT",
      paymentSystem: "MASTERCARD",
      createdAt: "2026-01-02T00:00:00Z",
      pan: "5555555555555678",
      cvv: "123",
      sensitiveDataShownOnce: true,
    };

    server.use(
      http.post(CARDS_URL, async ({ request }) => {
        expect(request.headers.get("Idempotency-Key")).toBe(idempotencyKey);
        expect(request.headers.get("Content-Type")).toContain("application/json");

        await expect(request.json()).resolves.toEqual(body);

        return HttpResponse.json(issuedCard, { status: 201 });
      })
    );

    const store = createTestStore();

    const result = await store
      .dispatch(
        cardApi.endpoints.issueCard.initiate({
          body,
          idempotencyKey,
        })
      )
      .unwrap();

    expect(result).toEqual(issuedCard);
  });

  it("получает карту по идентификатору", async () => {
    const cardId = "card-1";
    const card = cardsPage.content[0];

    server.use(
      http.get(`${CARDS_URL}/${cardId}`, ({ request }) => {
        expect(request.method).toBe("GET");

        return HttpResponse.json(card);
      })
    );

    const store = createTestStore();

    const result = await store
      .dispatch(cardApi.endpoints.getCardById.initiate(cardId))
      .unwrap();

    expect(result).toEqual(card);
  });

  it("загружает карты с фильтрами и сортировкой", async () => {
    let requestUrl: URL | undefined;

    server.use(
      http.get(`${CARDS_URL}/me`, ({ request }) => {
        requestUrl = new URL(request.url);

        return HttpResponse.json(cardsPage);
      })
    );

    const store = createTestStore();

    await store
      .dispatch(
        cardApi.endpoints.getMyCards.initiate({
          page: 2,
          size: 5,
          accountId: "account-2",
          status: "BLOCKED",
          sort: ["expiryYear,ASC", "cardId,DESC"],
        })
      )
      .unwrap();

    expect(requestUrl).toBeDefined();
    expect(requestUrl?.searchParams.get("page")).toBe("2");
    expect(requestUrl?.searchParams.get("size")).toBe("5");
    expect(requestUrl?.searchParams.get("accountId")).toBe("account-2");
    expect(requestUrl?.searchParams.get("status")).toBe("BLOCKED");
    expect(requestUrl?.searchParams.get("sort")).toBe(
      "expiryYear,ASC,cardId,DESC"
    );
  });

  it("загружает список карт с параметрами по умолчанию", async () => {
    let requestUrl: URL | undefined;

    server.use(
      http.get(`${CARDS_URL}/me`, ({ request }) => {
        requestUrl = new URL(request.url);

        return HttpResponse.json(cardsPage);
      })
    );

    const store = createTestStore();

    const result = await store
      .dispatch(cardApi.endpoints.getMyCards.initiate())
      .unwrap();

    expect(requestUrl).toBeDefined();
    expect(requestUrl?.searchParams.get("page")).toBe("0");
    expect(requestUrl?.searchParams.get("size")).toBe("20");
    expect(requestUrl?.searchParams.get("sort")).toBe("createdAt,DESC");
    expect(requestUrl?.searchParams.has("accountId")).toBe(false);
    expect(requestUrl?.searchParams.has("status")).toBe(false);

    expect(result).toEqual(cardsPage);
  });
});