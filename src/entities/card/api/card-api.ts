import { baseApi } from "@/shared/api/baseApi";
import { API_ENDPOINTS } from "@/shared/config/endpoints";
import type {
  PageCardResponse,
  IssueCardResponse,
  IssueCardRequest,
  GetMyCardsQueryParams,
  Card,
  CloseCardResponse,
} from "../model/types";

export const cardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMyCards: build.query<PageCardResponse, GetMyCardsQueryParams | void>({
      query: (arg) => ({
        url: API_ENDPOINTS.CARD.ME,
        method: "GET",
        params: {
          ...(arg?.accountId && { accountId: arg.accountId }),
          ...(arg?.status && { status: arg.status }),
          page: arg?.page ?? 0,
          size: arg?.size ?? 20,
          sort: arg?.sort ?? ["createdAt,DESC"],
        },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.content.map(({ cardId }) => ({
                type: "Card" as const,
                id: cardId,
              })),
              { type: "Card", id: "LIST" },
            ]
          : [{ type: "Card", id: "LIST" }],
    }),

    getCardById: build.query<Card, string>({
      query: (id) => API_ENDPOINTS.CARD.GET(id),
      providesTags: (result, error, id) => [{ type: "Card", id }],
    }),

    issueCard: build.mutation<
      IssueCardResponse,
      { body: IssueCardRequest; idempotencyKey: string }
    >({
      query: ({ body, idempotencyKey }) => ({
        url: API_ENDPOINTS.CARD.POST,
        method: "POST",
        body,
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
      }),
      invalidatesTags: [{ type: "Card", id: "LIST" }],
    }),

    closeCard: build.mutation<CloseCardResponse, string>({
      query: (cardId) => ({
        url: API_ENDPOINTS.CARD.CLOSE(cardId),
        method: "POST",
      }),
      invalidatesTags: (_, __, cardId) => [
        { type: "Card", id: "LIST" },
        { type: "Card", id: cardId },
      ],
    }),


    unblockCard: build.mutation<Card, string>({
      query: (cardId) => ({
        url: API_ENDPOINTS.CARD.UNBLOCK(cardId),
        method: "POST",
      }),
      invalidatesTags: (_, __, cardId) => [
        { type: "Card", id: "LIST" },
        { type: "Card", id: cardId },
      ],
    }),
  }), 
}); 

export const {
  useGetMyCardsQuery,
  useIssueCardMutation,
  useGetCardByIdQuery,
  useCloseCardMutation,
  useUnblockCardMutation, 
} = cardApi;
