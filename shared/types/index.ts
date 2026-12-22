export type ProductAvailability = "available" | "unavailable";

export interface ProductVariant {
  id: string;
  name: string;
  priceDelta: number;
}

export interface ProductAddon {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
}

export interface ProductSummary {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price: number;
  salePrice?: number | null;
  categoryId: string;
  availability: ProductAvailability;
  isFeatured?: boolean;
  rating?: number;
  prepTimeMinutes?: number;
  variants?: ProductVariant[];
  addons?: ProductAddon[];
}

export interface CategorySummary {
  id: string;
  name: string;
  imageUrl?: string;
  isActive: boolean;
  sortOrder?: number;
}

export interface PromotionBanner {
  id: string;
  title: string;
  subtitle: string;
  badgeText?: string;
  imageUrl?: string;
  discountCode?: string;
  isActive: boolean;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type OrderType = "delivery" | "pickup" | "dine_in";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  variantName?: string;
  addons?: { name: string; price: number }[];
  notes?: string;
}

export interface OrderSummary {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  deliveryAddress?: string;
  tableNumber?: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: "cash" | "card" | "online";
  paymentStatus: "pending" | "paid" | "refunded";
  createdAt: string;
  updatedAt: string;
}

export interface CustomerAddress {
  id: string;
  label: string;
  street: string;
  area: string;
  city: string;
  instructions?: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  addresses: CustomerAddress[];
}
