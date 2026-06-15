export type KitKey = "core" | "edc" | "matchday";

export interface Kit {
  key: KitKey;
  name: string;
  shortName: string;
  price: string;
  priceCents: number;
  summary: string;
  includes: string;
}

export interface ProductPhoto {
  src: string;
  alt: string;
}

const ASSET_BASE = "/assets/products";

export const KITS: Record<KitKey, Kit> = {
  core: {
    key: "core",
    name: "The Core Kit",
    shortName: "Core Kit",
    price: "$59.00",
    priceCents: 5900,
    summary:
      "The minimalist essential. Perfect for keeping your phone secure and accessible while you enjoy the show.",
    includes:
      "Includes: The Endgame Sling base, universal phone tether tab, and a secure S-Biner lock for your keys.",
  },
  edc: {
    key: "edc",
    name: "The Everyday Carry (EDC) Kit",
    shortName: "Everyday Carry (EDC) Kit",
    price: "$79.00",
    priceCents: 7900,
    summary:
      "Everything you need for the day, nothing you don't. Grab your ID, tap your card for merch, and get back to the action.",
    includes:
      "Includes: The Core Kit + a rugged, carbon-fiber textured hard-shell wallet that holds up to 6 cards.",
  },
  matchday: {
    key: "matchday",
    name: "The Matchday Kit",
    shortName: "Matchday Kit",
    price: "$109.00",
    priceCents: 10900,
    summary:
      "The ultimate stadium and arena pass. The premium sling serves as the heavy-duty strap for a transparent pouch, ensuring you never get turned away at the gates.",
    includes:
      "Includes: The Everyday Carry (EDC) Kit + a stadium-approved clear crossbody pack.",
  },
};

export const KIT_ORDER: KitKey[] = ["core", "edc", "matchday"];

const SLING_DETAIL_PHOTOS: ProductPhoto[] = [
  { src: `${ASSET_BASE}/sling-full.jpg`, alt: "Endgame Sling full length" },
  {
    src: `${ASSET_BASE}/details/sling-detail-1.jpg`,
    alt: "Endgame Sling hardware detail",
  },
  {
    src: `${ASSET_BASE}/details/sling-detail-2.jpg`,
    alt: "Endgame Sling cord detail",
  },
];

export const PRODUCT_PHOTOS: Record<KitKey, ProductPhoto[]> = {
  core: [
    { src: `${ASSET_BASE}/core/core-kit-1.jpg`, alt: "Endgame Sling Core Kit" },
    {
      src: `${ASSET_BASE}/core/core-kit-2.jpg`,
      alt: "Endgame Sling Core Kit detail",
    },
    ...SLING_DETAIL_PHOTOS,
  ],
  edc: [
    {
      src: `${ASSET_BASE}/edc/edc-kit-1.jpg`,
      alt: "Endgame Sling Everyday Carry (EDC) Kit",
    },
    {
      src: `${ASSET_BASE}/edc/edc-kit-2.jpg`,
      alt: "Endgame Sling Everyday Carry (EDC) Kit card wallet",
    },
    {
      src: `${ASSET_BASE}/edc/edc-kit-3.jpg`,
      alt: "Endgame Sling Everyday Carry (EDC) Kit detail",
    },
    ...SLING_DETAIL_PHOTOS,
  ],
  matchday: [
    {
      src: `${ASSET_BASE}/matchday/matchday-kit-1.jpg`,
      alt: "Endgame Sling Matchday Kit",
    },
    {
      src: `${ASSET_BASE}/matchday/matchday-kit-2.jpg`,
      alt: "Endgame Sling Matchday Kit clear pouch",
    },
    {
      src: `${ASSET_BASE}/matchday/matchday-kit-3.jpg`,
      alt: "Endgame Sling Matchday Kit detail",
    },
    ...SLING_DETAIL_PHOTOS,
  ],
};

/* Stock is modeled as shared component pools, mirroring the original store. */
type PoolKey = "core" | "edc" | "matchday";

export const STOCK_POOLS: Record<PoolKey, { name: string; stockQuantity: number }> = {
  core: { name: "Core Kit base", stockQuantity: 20 },
  edc: { name: "Everyday Carry (EDC) Kit component", stockQuantity: 10 },
  matchday: { name: "Matchday Kit component", stockQuantity: 5 },
};

const KIT_STOCK_USAGE: Record<KitKey, Partial<Record<PoolKey, number>>> = {
  core: { core: 1 },
  edc: { core: 1, edc: 1 },
  matchday: { core: 1, edc: 1, matchday: 1 },
};

export type CartState = Partial<Record<KitKey, number>>;

export function formatCurrency(priceCents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceCents / 100);
}

function getCartStockUsage(cart: CartState): Partial<Record<PoolKey, number>> {
  return (Object.entries(cart) as [KitKey, number][]).reduce(
    (usage, [kitKey, quantity]) => {
      Object.entries(KIT_STOCK_USAGE[kitKey] ?? {}).forEach(
        ([poolKey, quantityPerKit]) => {
          const key = poolKey as PoolKey;
          usage[key] = (usage[key] ?? 0) + (quantityPerKit ?? 0) * quantity;
        },
      );
      return usage;
    },
    {} as Partial<Record<PoolKey, number>>,
  );
}

/* Maximum addable quantity of a kit, given what is already in the cart. */
export function getMaxCartQuantity(kitKey: KitKey, cart: CartState): number {
  const stockUsage = KIT_STOCK_USAGE[kitKey];
  if (!stockUsage) return Infinity;

  const comparisonCart: CartState = { ...cart };
  delete comparisonCart[kitKey];
  const currentUsage = getCartStockUsage(comparisonCart);

  return Math.max(
    0,
    Math.min(
      ...Object.entries(stockUsage).map(([poolKey, quantityPerKit]) => {
        const stockQuantity = STOCK_POOLS[poolKey as PoolKey]?.stockQuantity;
        if (!Number.isInteger(stockQuantity)) return Infinity;
        return Math.floor(
          (stockQuantity - (currentUsage[poolKey as PoolKey] ?? 0)) /
            (quantityPerKit ?? 1),
        );
      }),
    ),
  );
}

export function clampKitQuantity(
  kitKey: KitKey,
  quantity: number,
  cart: CartState = {},
): number {
  const kit = KITS[kitKey];
  if (!kit || !Number.isFinite(quantity)) return 0;

  const whole = Math.max(0, Math.floor(quantity));
  const max = getMaxCartQuantity(kitKey, cart);
  return Number.isFinite(max) ? Math.min(whole, max) : whole;
}
