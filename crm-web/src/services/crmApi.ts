import {
  MOCK_CATEGORIES,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_PROMOTIONS,
} from "@shared/fixtures/mockData";
import type {
  CategorySummary,
  OrderStatus,
  OrderSummary,
  ProductSummary,
  PromotionBanner,
} from "@shared/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

// In-memory dev store so CRM mutations reflect immediately in dev mode
let devOrders = [...MOCK_ORDERS];
let devProducts = [...MOCK_PRODUCTS];

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  if (!API_BASE_URL) {
    return Promise.resolve(fallback);
  }
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) throw new Error(`CRM API error: ${res.status}`);
  return res.json() as Promise<T>;
}

export const crmApi = {
  getOrders: (): Promise<OrderSummary[]> =>
    fetchJson("/api/crm/orders", devOrders),

  getOrderById: (id: string): Promise<OrderSummary | undefined> =>
    fetchJson(
      `/api/crm/orders/${id}`,
      devOrders.find((o) => o.id === id)
    ),

  updateOrderStatus: async (
    id: string,
    status: OrderStatus
  ): Promise<OrderSummary | undefined> => {
    devOrders = devOrders.map((o) =>
      o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o
    );
    return devOrders.find((o) => o.id === id);
  },

  getProducts: (): Promise<ProductSummary[]> =>
    fetchJson("/api/crm/products", devProducts),

  toggleProductAvailability: async (id: string): Promise<ProductSummary | undefined> => {
    devProducts = devProducts.map((p) =>
      p.id === id
        ? {
            ...p,
            availability:
              p.availability === "available" ? "unavailable" : "available",
          }
        : p
    );
    return devProducts.find((p) => p.id === id);
  },

  getCategories: (): Promise<CategorySummary[]> =>
    fetchJson("/api/crm/categories", MOCK_CATEGORIES),

  getPromotions: (): Promise<PromotionBanner[]> =>
    fetchJson("/api/crm/promotions", MOCK_PROMOTIONS),
};
