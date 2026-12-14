import { api } from "@/lib/api";
import { GameCategory, GameItem } from "@/features/Items/types";
import { OSRS_ITEMS, RS3_ITEMS } from "@/features/Items/data/itemsData";
import { OSRS_SKILLS } from "@/features/Skilling/constants";
import { SkillInfo } from "@/features/Skilling/types";

export interface QueryItemsParams {
  search?: string;
  inStock?: boolean;
  visible?: boolean;
  page?: number;
  limit?: number;
}

/**
 * RS3 items are priced by this site (millions x USD-per-million, computed in
 * /api/rs3-items), not by the backend catalog.
 */
async function getRs3Items(): Promise<GameItem[]> {
  try {
    const response = await fetch("/api/rs3-items", {
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return RS3_ITEMS;
    const json = await response.json();
    const data = json?.data;
    return Array.isArray(data) && data.length > 0 ? (data as GameItem[]) : RS3_ITEMS;
  } catch {
    return RS3_ITEMS;
  }
}

export const catalogService = {
  async getItems(
    game: GameCategory,
    params?: QueryItemsParams
  ): Promise<GameItem[]> {
    if (game === "RS3") return getRs3Items();

    const gameKey = game.toLowerCase();
    const fallbackList = game === "OSRS" ? OSRS_ITEMS : RS3_ITEMS;

    try {
      const response = await api.get(`/catalog/${gameKey}-items`, {
        params: {
          visible: true,
          limit: 100,
          ...params,
        },
        timeout: 2500,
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

  async getSkillingSkills(): Promise<SkillInfo[]> {
    try {
      const response = await api.get("/catalog/skilling", {
        params: {
          visible: true,
          limit: 50,
        },
        timeout: 2500,
      });

      const rawData = response.data?.data;
      if (!Array.isArray(rawData) || rawData.length === 0) {
        return OSRS_SKILLS;
      }

      const byId = new Map<string, any>();
      for (const entry of rawData) {
        if (entry?.visible === false) continue;
        const key = String(entry?.item_id || entry?.name || "").toLowerCase();
        if (key) byId.set(key, entry);
      }

      return OSRS_SKILLS.map((skill) => {
        const remote = byId.get(skill.id.toLowerCase());
        if (!remote) return skill;

        const remoteRate =
          typeof remote?.methods?.ratePerM === "number" &&
          remote.methods.ratePerM > 0
            ? remote.methods.ratePerM
            : skill.ratePerM;

        return {
          ...skill,
          name: remote.name ? String(remote.name).toUpperCase() : skill.name,
          icon: remote.image || skill.icon,
          ratePerM: remoteRate,
        };
      });
    } catch {
      return OSRS_SKILLS;
    }
  },
};
