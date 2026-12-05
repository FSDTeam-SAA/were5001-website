import { DiaryItem } from "./types";

export const DIARY_STEPS = [
  {
    step: 1,
    title: "Add your desired achievement diary to your cart",
  },
  {
    step: 2,
    title: "Complete payment with any method of your choice",
  },
  {
    step: 3,
    title: "Choose payment method and proceed your payment",
  },
  {
    step: 4,
    title: "Wait for your order to get completed and leave feedback",
  },
];

export const DIARY_ITEMS: DiaryItem[] = [
  {
    id: "ardougne",
    name: "ARDOUGNE DIARY",
    image: "/assets/diaries/ardougne-cloak-4.webp",
    defaultTier: "Easy",
    prices: { Easy: 1.28, Medium: 1.66, Hard: 3.06, Elite: 3.83 },
  },
  {
    id: "desert",
    name: "DESERT DIARY",
    image: "/assets/diaries/desert-amulet-4.webp",
    defaultTier: "Medium",
    prices: { Easy: 1.02, Medium: 1.66, Hard: 3.57, Elite: 4.59 },
  },
  {
    id: "falador",
    name: "FALADOR DIARY",
    image: "/assets/diaries/falador-shield-4.webp",
    defaultTier: "Easy",
    prices: { Easy: 1.28, Medium: 2.55, Hard: 4.46, Elite: 6.38 },
  },
  {
    id: "fremennik",
    name: "FREMENNIK DIARY",
    image: "/assets/diaries/fremennik-sea-boots-4.webp",
    defaultTier: "Medium",
    prices: { Easy: 1.66, Medium: 1.66, Hard: 3.19, Elite: 6.38 },
  },
  {
    id: "kandarin",
    name: "KANDARIN DIARY",
    image: "/assets/diaries/kandarin-headgear-4.webp",
    defaultTier: "Easy",
    prices: { Easy: 0.89, Medium: 3.19, Hard: 3.44, Elite: 4.72 },
  },
  {
    id: "karamja",
    name: "KARAMJA DIARY",
    image: "/assets/diaries/karamja-gloves-4.webp",
    defaultTier: "Medium",
    prices: { Easy: 1.28, Medium: 2.68, Hard: 3.83, Elite: 4.34 },
  },
  {
    id: "kourend-and-kebos",
    name: "KOUREND & KEBOS DIARY",
    image: "/assets/diaries/radas-blessing-4.webp",
    defaultTier: "Easy",
    prices: { Easy: 1.66, Medium: 2.68, Hard: 3.19, Elite: 11.48 },
  },
  {
    id: "lumbridge-draynor",
    name: "LUMBRIDGE & DRAYNOR DIARY",
    image: "/assets/diaries/explorers-ring-4.webp",
    defaultTier: "Easy",
    prices: { Easy: 1.28, Medium: 1.66, Hard: 3.19, Elite: 5.10 },
  },
  {
    id: "morytania",
    name: "MORYTANIA DIARY",
    image: "/assets/diaries/morytania-legs-4.webp",
    defaultTier: "Hard",
    prices: { Easy: 1.28, Medium: 2.55, Hard: 3.19, Elite: 3.83 },
  },
  {
    id: "varrock",
    name: "VARROCK DIARY",
    image: "/assets/diaries/varrock-armour-4.webp",
    defaultTier: "Medium",
    prices: { Easy: 1.28, Medium: 2.55, Hard: 3.19, Elite: 3.19 },
  },
  {
    id: "western-provinces",
    name: "WESTERN PROVINCES DIARY",
    image: "/assets/diaries/western-banner-4.webp",
    defaultTier: "Hard",
    prices: { Easy: 1.28, Medium: 3.19, Hard: 5.10, Elite: 16.58 },
  },
  {
    id: "wilderness",
    name: "WILDERNESS DIARY",
    image: "/assets/diaries/wilderness-sword-4.webp",
    defaultTier: "Hard",
    prices: { Easy: 1.28, Medium: 2.04, Hard: 5.10, Elite: 6.38 },
  },
];
