import { api } from "@/lib/api";
import { GameCategory, GameItem } from "@/features/Items/types";
import { OSRS_ITEMS, RS3_ITEMS } from "@/features/Items/data/itemsData";

export interface QueryItemsParams {
  search?: string;
  inStock?: boolean;
  visible?: boolean;
  page?: number;
  limit?: number;
}

export const catalogService = {
  async getItems(
    game: GameCategory,
    params?: QueryItemsParams
  ): Promise<GameItem[]> {
    const gameKey = game.toLowerCase();
    const fallbackList = game === "OSRS" ? OSRS_ITEMS : RS3_ITEMS;

    try {
      const response = await api.get(`/catalog/${gameKey}-items`, {
        params: {
          visible: true,
          limit: 100,
          ...params,
        },
        timeout: 4000,
      });

      const rawData = response.data?.data;
      if (Array.isArray(rawData) && rawData.length > 0) {
        const apiOrigin = (process.env.NEXT_PUBLIC_API_URL || "").replace(
          /\/api\/v1\/?$/,
          ""
        );

        return rawData
          .filter((item: any) => item.visible !== false)
          .map((item: any, idx: number) => {
            const rawImage = typeof item.image === "string" ? item.image : "";
            const resolvedImage =
              rawImage.startsWith("/uploads/") && apiOrigin
                ? `${apiOrigin}${rawImage}`
                : rawImage ||
                  (game === "OSRS"
                    ? "/assets/items/twisted-bow.png"
                    : "/assets/items/spectral-spirit-shield.png");

            return {
              id: item._id || item.item_id || `${gameKey}-item-${idx}`,
              name: item.name || "RuneScape Item",
              price:
                typeof item.price === "number"
                  ? item.price
                  : item.price !== undefined
                  ? Number(item.price) || 0
                  : 0,
              image: resolvedImage,
              inStock: item.inStock ?? true,
              game,
              category: item.category || "Items",
              popularRank: idx + 1,
            };
          });
      }

      return fallbackList;
    } catch {
      return fallbackList;
    }
  },
};
