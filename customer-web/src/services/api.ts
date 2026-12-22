import {
  MOCK_CATEGORIES,
  MOCK_CUSTOMER_PROFILE,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_PROMOTIONS,
} from "@shared/fixtures/mockData";
import type {
  CategorySummary,
  CustomerProfile,
  OrderSummary,
  ProductSummary,
  PromotionBanner,
} from "@shared/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  if (!API_BASE_URL) {
    // Development mode: return clearly labeled mock fixtures
    return Promise.resolve(fallback);
  }
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const customerApi = {
  getCategories: (): Promise<CategorySummary[]> =>
    fetchJson("/api/categories", MOCK_CATEGORIES),

  getProducts: (categoryId?: string): Promise<ProductSummary[]> => {
    const filtered = categoryId
      ? MOCK_PRODUCTS.filter((p) => p.categoryId === categoryId)
      : MOCK_PRODUCTS;
    return fetchJson(
      categoryId ? `/api/products?categoryId=${categoryId}` : "/api/products",
      filtered
    );
  },

  getProductById: (productId: string): Promise<ProductSummary | undefined> =>
    fetchJson(
      `/api/products/${productId}`,
      MOCK_PRODUCTS.find((p) => p.id === productId)
    ),

  getPromotions: (): Promise<PromotionBanner[]> =>
    fetchJson("/api/promotions", MOCK_PROMOTIONS),

  getOrders: (): Promise<OrderSummary[]> =>
    fetchJson("/api/orders/my", MOCK_ORDERS),

  getOrderById: (orderId: string): Promise<OrderSummary | undefined> =>
    fetchJson(
      `/api/orders/${orderId}`,
      MOCK_ORDERS.find((o) => o.id === orderId)
    ),

  getProfile: (): Promise<CustomerProfile> =>
    fetchJson("/api/customer/profile", MOCK_CUSTOMER_PROFILE),
};
