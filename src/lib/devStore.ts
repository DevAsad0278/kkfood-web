import type {
  CategorySummary,
  OrderSummary,
  ProductSummary,
  PromotionBanner,
} from "@shared/types";

const pizzaVariants = (s: number, m: number, l: number, xl: number) => [
  { id: "s", name: "Small (S)", priceDelta: 0 },
  { id: "m", name: "Medium (M)", priceDelta: m - s },
  { id: "l", name: "Large (L)", priceDelta: l - s },
  { id: "xl", name: "Extra Large (XL)", priceDelta: xl - s },
];

const IMG_PIZZA = "/images/pizza.jpg";
const IMG_BURGER = "/images/burger.jpg";
const IMG_FRIED = "/images/fried.jpg";
const IMG_FRIES = "/images/fries.jpg";
const IMG_SHAWARMA = "/images/shawarma.jpg";
const IMG_MANDI = "/images/mandi.jpg";
const IMG_DEAL = "/images/deal.jpg";

const globalForDevStore = globalThis as unknown as {
  devCategories?: CategorySummary[];
  devProducts?: ProductSummary[];
  devOrders?: OrderSummary[];
  devPromotions?: PromotionBanner[];
};

const initialCategories: CategorySummary[] = [
  { id: "cat-pizza", name: "Signature Pizza", sortOrder: 1, isActive: true, imageUrl: IMG_PIZZA },
  { id: "cat-special", name: "Special Edition", sortOrder: 2, isActive: true, imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80" },
  { id: "cat-fried", name: "Fried Items", sortOrder: 3, isActive: true, imageUrl: IMG_FRIED },
  { id: "cat-shawarma", name: "Shawarma, Rolls & Pasta", sortOrder: 4, isActive: true, imageUrl: IMG_SHAWARMA },
  { id: "cat-burgers", name: "Burgers", sortOrder: 5, isActive: true, imageUrl: IMG_BURGER },
  { id: "cat-mandi", name: "Arabic Mandi Platter", sortOrder: 6, isActive: true, imageUrl: IMG_MANDI },
  { id: "cat-deals", name: "Deals", sortOrder: 7, isActive: true, imageUrl: IMG_DEAL },
  { id: "cat-midnight", name: "Mid Night Special", sortOrder: 8, isActive: true, imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
];

export const devCategories: CategorySummary[] =
  globalForDevStore.devCategories ??
  (globalForDevStore.devCategories = initialCategories);

const initialProducts: ProductSummary[] = [
  // 1. Signature Pizza
  { id: "p-1", name: "K.K Special Pizza", price: 600, categoryId: "cat-pizza", availability: "available", isFeatured: true, imageUrl: IMG_PIZZA, variants: pizzaVariants(600, 1200, 1600, 2350) },
  { id: "p-2", name: "Nawabi Pizza", price: 650, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(650, 1200, 1700, 2500) },
  { id: "p-3", name: "Stuffed Crust Pizza", price: 650, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(650, 1350, 1700, 2500) },
  { id: "p-4", name: "Crown Crust Pizza", price: 650, categoryId: "cat-pizza", availability: "available", isFeatured: true, imageUrl: IMG_PIZZA, variants: pizzaVariants(650, 1350, 1700, 2500) },
  { id: "p-5", name: "Behari Kabab Pizza", price: 650, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(650, 1350, 1700, 2500) },
  { id: "p-6", name: "Fajita Pizza", price: 600, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(600, 1150, 1500, 2350) },
  { id: "p-7", name: "Tikka Pizza", price: 600, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(600, 1150, 1500, 2350) },
  { id: "p-8", name: "Malai Boti Pizza", price: 600, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(600, 1250, 1600, 2500) },
  { id: "p-9", name: "Vegetable Pizza", price: 500, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(500, 1100, 1400, 2200) },
  { id: "p-10", name: "Achari Pizza", price: 600, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(600, 1150, 1600, 2500) },
  { id: "p-11", name: "Two in One", price: 700, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(700, 1350, 1700, 2500) },
  { id: "p-12", name: "Cheese Pizza", price: 600, categoryId: "cat-pizza", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA, variants: pizzaVariants(600, 1150, 1500, 2350) },

  // 2. Special Edition
  { id: "p-13", name: "Spring Roll", price: 550, categoryId: "cat-special", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-14", name: "Pizza Paratha", price: 500, categoryId: "cat-special", availability: "available", isFeatured: true, imageUrl: IMG_PIZZA },

  // 3. Fried Items
  { id: "p-15", name: "Thigh Piece", price: 250, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-16", name: "Leg Piece", price: 380, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-17", name: "Chest Piece", price: 480, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-18", name: "Nuggets – 5 Pcs", price: 300, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-19", name: "Nuggets – 10 Pcs", price: 600, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-20", name: "Crispy Wings – 5 Pcs", price: 300, categoryId: "cat-fried", availability: "available", isFeatured: true, imageUrl: IMG_FRIED },
  { id: "p-21", name: "Crispy Wings – 10 Pcs", price: 600, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-22", name: "Oven Baked Wings – 6 Pcs", price: 360, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-23", name: "Oven Baked Wings – 10 Pcs", price: 600, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-24", name: "Oven Baked Wings – 12 Pcs", price: 700, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIED },
  { id: "p-25", name: "French Fries", price: 150, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIES, variants: [{ id: "s", name: "Small", priceDelta: 0 }, { id: "m", name: "Medium", priceDelta: 50 }, { id: "l", name: "Large", priceDelta: 150 }] },
  { id: "p-26", name: "Mayo Fries", price: 250, categoryId: "cat-fried", availability: "available", isFeatured: false, imageUrl: IMG_FRIES },
  { id: "p-27", name: "Loaded Fries", price: 500, categoryId: "cat-fried", availability: "available", isFeatured: true, imageUrl: IMG_FRIES, variants: [{ id: "r", name: "Regular", priceDelta: 0 }, { id: "l", name: "Large", priceDelta: 300 }] },

  // 4. Shawarma, Rolls & Pasta
  { id: "p-28", name: "K.K Special Shawarma", price: 250, categoryId: "cat-shawarma", availability: "available", isFeatured: true, imageUrl: IMG_SHAWARMA },
  { id: "p-29", name: "Chicken Shawarma", price: 180, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-30", name: "Zinger Shawarma", price: 320, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-31", name: "Chicken Chessy Shawarma", price: 250, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-32", name: "Zinger Partha Roll", price: 380, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-33", name: "Chicken Partha Roll", price: 300, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-34", name: "Platter Shawarma", price: 400, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA },
  { id: "p-35", name: "Macaroni Pasta", price: 500, categoryId: "cat-shawarma", availability: "available", isFeatured: false, imageUrl: IMG_SHAWARMA, variants: [{ id: "r", name: "Regular", priceDelta: 0 }, { id: "l", name: "Large", priceDelta: 300 }] },
  { id: "p-36", name: "Chicken Chessy Pasta", price: 550, categoryId: "cat-shawarma", availability: "available", isFeatured: true, imageUrl: IMG_SHAWARMA, variants: [{ id: "r", name: "Regular", priceDelta: 0 }, { id: "l", name: "Large", priceDelta: 250 }] },

  // 5. Burgers
  { id: "p-37", name: "K.K Special Burger", price: 600, categoryId: "cat-burgers", availability: "available", isFeatured: true, imageUrl: IMG_BURGER },
  { id: "p-38", name: "Beef Burger", price: 700, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-39", name: "Zinger Burger", price: 380, categoryId: "cat-burgers", availability: "available", isFeatured: true, imageUrl: IMG_BURGER },
  { id: "p-40", name: "Chappli Burger", price: 300, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-41", name: "Peety Burger", price: 300, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-42", name: "Aflatoon Burger", price: 750, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-43", name: "Turkish Burger", price: 550, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-44", name: "Chicken Burger", price: 270, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-45", name: "Fish Burger", price: 700, categoryId: "cat-burgers", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },

  // 6. Arabic Mandi Platter
  { id: "p-46", name: "Full Mandi Platter & B.B.Q", price: 3000, categoryId: "cat-mandi", availability: "available", isFeatured: true, imageUrl: IMG_MANDI },
  { id: "p-47", name: "Half Mandi Platter", price: 1500, categoryId: "cat-mandi", availability: "available", isFeatured: false, imageUrl: IMG_MANDI },

  // 7. Deals Menu
  { id: "p-48", name: "Deal 01: 1 Zinger + Fries + Drink", price: 580, categoryId: "cat-deals", availability: "available", isFeatured: true, imageUrl: IMG_DEAL },
  { id: "p-49", name: "Deal 02: 1 Peety + Fries + Drink", price: 490, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-50", name: "Deal 03: 1 Zinger + 1 Chappli Fries + 2 Drinks", price: 950, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-51", name: "Deal 04: 1 Peety + 1 Chappli + 1 Ltr", price: 720, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-52", name: "Deal 05: 5 Wings + 5 Nuggets + 5 Fries + 1 Ltr", price: 1000, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-53", name: "Deal 06: Pizza Paratha + Turkish + 1 Ltr", price: 1190, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-54", name: "Deal 10: 2 Medium Pizza + 10 Wings + 1.5 Ltr", price: 2850, categoryId: "cat-deals", availability: "available", isFeatured: true, imageUrl: IMG_DEAL },
  { id: "p-55", name: "Deal 11: 2 Small Pizza + 2 Zinger + 1.5 Ltr", price: 1950, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-56", name: "Deal 12: 1 Large Pizza + 2 Zinger + 1.5 Ltr", price: 2300, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-57", name: "Deal 13: 4 Zinger + 1.5 Ltr", price: 1650, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-58", name: "Deal 14: 2 Medium Pizza + 1.5 Ltr", price: 2250, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-59", name: "Deal 15: 1 Large + 1 Medium Pizza + 1.5 Ltr", price: 2650, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-60", name: "Deal 16: 1 Large Pizza + 5 Wings + 5 Nuggets + 5 Fries + 1.5 Ltr", price: 2450, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-61", name: "Deal 17: 1 Small Pizza + 2 Zinger + 1 Ltr", price: 1450, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-62", name: "Deal 18: 2 Small Pizza + 1 Ltr", price: 1320, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-63", name: "Deal 19: 2 Small Pizza + 2 Zinger + 1 Ltr", price: 2050, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-64", name: "Deal 20: 1 Large Pizza + 4 Zinger + 1.5 Ltr", price: 3100, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },
  { id: "p-65", name: "Deal 21: Spring Roll + Fajita Large + 1.5 Ltr", price: 2150, categoryId: "cat-deals", availability: "available", isFeatured: false, imageUrl: IMG_DEAL },

  // 8. Midnight Special Deals (11 PM - 3 AM)
  { id: "p-66", name: "Midnight 16: 1 Medium Pizza + 1 Ltr", price: 1100, categoryId: "cat-midnight", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA },
  { id: "p-67", name: "Midnight 17: 1 Large Pizza + 1.5 Ltr", price: 1600, categoryId: "cat-midnight", availability: "available", isFeatured: false, imageUrl: IMG_PIZZA },
  { id: "p-68", name: "Midnight 18: 4 Zinger + 1.5 Ltr", price: 1650, categoryId: "cat-midnight", availability: "available", isFeatured: false, imageUrl: IMG_BURGER },
  { id: "p-69", name: "Midnight 19: 2 Large Pizza + 20 Wings + 2 × 1.5 Ltr", price: 4350, categoryId: "cat-midnight", availability: "available", isFeatured: true, imageUrl: IMG_DEAL },
];

export const devProducts: ProductSummary[] =
  globalForDevStore.devProducts ??
  (globalForDevStore.devProducts = initialProducts);

const initialOrders: OrderSummary[] = [
  {
    id: "kkfood001",
    orderNumber: "kkfood001",
    customerName: "Ali Raza",
    customerPhone: "+92 300 1234567",
    orderType: "delivery",
    deliveryAddress: "DHA Phase 5, Lahore",
    status: "preparing",
    items: [
      { id: "oi-1", productId: "p-39", productName: "Zinger Burger", quantity: 2, unitPrice: 380 },
      { id: "oi-2", productId: "p-27", productName: "Loaded Fries", quantity: 1, unitPrice: 500 },
    ],
    subtotal: 1260,
    deliveryFee: 0,
    discount: 0,
    total: 1260,
    paymentMethod: "cash",
    paymentStatus: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const devOrders: OrderSummary[] =
  globalForDevStore.devOrders ?? (globalForDevStore.devOrders = initialOrders);

const initialPromotions: PromotionBanner[] = [
  {
    id: "promo-1",
    title: "K.K Fast Food Deals",
    subtitle: "Fresh, Crispy & Delicious — Order Now!",
    badgeText: "HOT DEAL",
    discountCode: "FAST20",
    isActive: true,
  },
];

export const devPromotions: PromotionBanner[] =
  globalForDevStore.devPromotions ??
  (globalForDevStore.devPromotions = initialPromotions);
