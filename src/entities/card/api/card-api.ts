import { baseApi } from "@/shared/api/baseApi.ts";
import { API_ENDPOINTS } from "@/shared/config/endpoints.ts";
import type { Card, MineCards } from "@/entities/card/model/types.ts";

const cardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCardById: build.query<Card, string>({
      query: (id) => API_ENDPOINTS.CARD.GET(id),
      providesTags: (result, error, id) => [{ type: "Card", id }],
    }),

    // mocked, it will be fine in astb task with card service
    getCardsByUserId: build.query<MineCards, void>({
      query: () => ({
        url: API_ENDPOINTS.CARD.ME,
        method: "GET",
        params: {
          page: 0,
          size: 20,
          sort: "createdAt,DESC",
          status: "ACTIVE",
        },
      }),
      providesTags: () => [{ type: "Card", id: "LIST" }],
    }),
  }),
});
export const { useGetCardByIdQuery, useGetCardsByUserIdQuery } = cardApi;
