"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  CartState,
  KitKey,
  KITS,
  clampKitQuantity,
  getMaxCartQuantity,
} from "@/lib/store";

const STORAGE_KEY = "endgame-sling-cart-v1";
const EMPTY: CartState = {};

let cartState: CartState | null = null;
const listeners = new Set<() => void>();

function readStorage(): CartState {
  if (typeof window === "undefined") return {};
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return typeof parsed === "object" && parsed ? (parsed as CartState) : {};
  } catch {
    return {};
  }
}

/* Drop invalid keys / quantities and re-clamp against stock pools. */
function normalize(raw: CartState): CartState {
  const normalized: CartState = {};
  (Object.entries(raw) as [KitKey, number][]).forEach(([kitKey, quantity]) => {
    if (!KITS[kitKey] || Number(quantity) <= 0) return;
    const clamped = clampKitQuantity(kitKey, Number(quantity), normalized);
    if (clamped > 0) normalized[kitKey] = clamped;
  });
  return normalized;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function commit(next: CartState) {
  cartState = normalize(next);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartState));
  }
  emit();
}

function getSnapshot(): CartState {
  if (typeof window === "undefined") return EMPTY;
  if (cartState === null) cartState = normalize(readStorage());
  return cartState;
}

function getServerSnapshot(): CartState {
  return EMPTY;
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cartState = normalize(readStorage());
      emit();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function addToCart(kitKey: KitKey, quantity = 1) {
  if (!KITS[kitKey]) return;
  const current = getSnapshot();
  const next: CartState = { ...current };
  next[kitKey] = clampKitQuantity(kitKey, (next[kitKey] ?? 0) + quantity, next);
  commit(next);
}

export function updateQuantity(kitKey: KitKey, quantity: number) {
  if (!KITS[kitKey]) return;
  const next: CartState = { ...getSnapshot() };
  if (quantity <= 0) {
    delete next[kitKey];
  } else {
    next[kitKey] = clampKitQuantity(kitKey, quantity, next);
  }
  commit(next);
}

export function removeFromCart(kitKey: KitKey) {
  updateQuantity(kitKey, 0);
}

export function clearCart() {
  commit({});
}

export interface CartItem {
  key: KitKey;
  name: string;
  shortName: string;
  price: string;
  priceCents: number;
  quantity: number;
  subtotalCents: number;
}

interface UseCartValue {
  items: CartItem[];
  count: number;
  subtotalCents: number;
  isReady: boolean;
  addToCart: typeof addToCart;
  updateQuantity: typeof updateQuantity;
  removeFromCart: typeof removeFromCart;
  clearCart: typeof clearCart;
  getMaxQuantity: (kitKey: KitKey) => number;
}

/* Returns false during SSR + hydration, true once mounted on the client. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function useCart(): UseCartValue {
  const cart = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isReady = useHydrated();

  return useMemo(() => {
    const items: CartItem[] = (Object.entries(cart) as [KitKey, number][]).map(
      ([kitKey, quantity]) => {
        const kit = KITS[kitKey];
        return {
          key: kit.key,
          name: kit.name,
          shortName: kit.shortName,
          price: kit.price,
          priceCents: kit.priceCents,
          quantity,
          subtotalCents: kit.priceCents * quantity,
        };
      },
    );

    return {
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotalCents: items.reduce((sum, item) => sum + item.subtotalCents, 0),
      isReady,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getMaxQuantity: (kitKey: KitKey) => getMaxCartQuantity(kitKey, cart),
    };
  }, [cart, isReady]);
}

/* Kept for layout composition; cart state now lives in an external store. */
export function CartProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
