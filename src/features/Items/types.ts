export type GameCategory = "OSRS" | "RS3";

export interface GameItem {
  id: string;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
  game: GameCategory;
  category: "Weapons" | "Armor" | "Shields" | "Boots" | "Rares" | (string & {});
  popularRank: number;
  /** RS3 only: item value in millions of gp the USD price is derived from. */
  millions?: number;
  /** RS3 only: USD per million gp used to derive `price`. */
  ratePerM?: number;
}
