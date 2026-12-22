import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OrderType } from "@shared/types";

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  imageUrl?: string;
  unitPrice: number;
  quantity: number;
  variantName?: string;
  addons?: { name: string; price: number }[];
  notes?: string;
}

interface CartState {
  items: CartItem[];
  orderType: OrderType;
  promoCode: string | null;
  discountAmount: number;
  addItem: (item: Omit<CartItem, "cartItemId">) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  removeItem: (cartItemId: string) => void;
  setOrderType: (type: OrderType) => void;
  applyPromo: (code: string) => boolean;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotalCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      orderType: "delivery",
      promoCode: null,
      discountAmount: 0,

      addItem: (item) => {
        const key = `${item.productId}-${item.variantName || "std"}-${(item.addons || [])
          .map((a) => a.name)
          .join(",")}`;
        set((state) => {
          const existing = state.items.find((i) => i.cartItemId === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.cartItemId === key
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { ...item, cartItemId: key }],
          };
        });
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartItemId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.cartItemId === cartItemId ? { ...i, quantity } : i
          ),
        }));
      },

      removeItem: (cartItemId) => {
        set((state) => ({
          items: state.items.filter((i) => i.cartItemId !== cartItemId),
        }));
      },

      setOrderType: (orderType) => set({ orderType }),

      applyPromo: (code) => {
        const normalized = code.trim().toUpperCase();
        if (normalized === "FAST20") {
          const subtotal = get().getSubtotal();
          set({
            promoCode: normalized,
            discountAmount: Math.round(subtotal * 0.2),
          });
          return true;
        }
        return false;
      },

      clearCart: () =>
        set({ items: [], promoCode: null, discountAmount: 0 }),

      getSubtotal: () =>
        get().items.reduce((sum, item) => {
          const addonsTotal = (item.addons || []).reduce(
            (aSum, a) => aSum + a.price,
            0
          );
          return sum + (item.unitPrice + addonsTotal) * item.quantity;
        }, 0),

      getTotalCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    { name: "fast-food-cart" }
  )
);
