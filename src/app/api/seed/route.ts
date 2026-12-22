import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const CATEGORIES = [
  { name: "Signature Pizza", sortOrder: 1, imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80" },
  { name: "Special Edition", sortOrder: 2, imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80" },
  { name: "Fried Items", sortOrder: 3, imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80" },
  { name: "Shawarma, Rolls & Pasta", sortOrder: 4, imageUrl: "https://images.unsplash.com/photo-1642783944285-b33b18ef6c3b?w=400&q=80" },
  { name: "Burgers", sortOrder: 5, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
  { name: "Arabic Mandi Platter", sortOrder: 6, imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
  { name: "Deals", sortOrder: 7, imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80" },
  { name: "Mid Night Special", sortOrder: 8, imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
];

export async function GET() {
  return seedDatabase();
}

export async function POST() {
  return seedDatabase();
}

async function seedDatabase() {
  try {
    const catMap: Record<string, string> = {};

    for (const c of CATEGORIES) {
      const existing = await prisma.category.findFirst({ where: { name: c.name } });
      if (existing) {
        catMap[c.name] = existing.id;
      } else {
        const created = await prisma.category.create({ data: c });
        catMap[c.name] = created.id;
      }
    }

    const pizzaVariants = (s: number, m: number, l: number, xl: number) => [
      { id: "s", name: "Small (S)", priceDelta: 0 },
      { id: "m", name: "Medium (M)", priceDelta: m - s },
      { id: "l", name: "Large (L)", priceDelta: l - s },
      { id: "xl", name: "Extra Large (XL)", priceDelta: xl - s },
    ];

    const products = [
      // 1 - SIGNATURE PIZZA
      { name: "K.K Special Pizza", price: 600, category: "Signature Pizza", isFeatured: true, variants: pizzaVariants(600, 1200, 1600, 2350) },
      { name: "Nawabi Pizza", price: 650, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(650, 1200, 1700, 2500) },
      { name: "Stuffed Crust Pizza", price: 650, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(650, 1350, 1700, 2500) },
      { name: "Crown Crust Pizza", price: 650, category: "Signature Pizza", isFeatured: true, variants: pizzaVariants(650, 1350, 1700, 2500) },
      { name: "Behari Kabab Pizza", price: 650, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(650, 1350, 1700, 2500) },
      { name: "Fajita Pizza", price: 600, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(600, 1150, 1500, 2350) },
      { name: "Tikka Pizza", price: 600, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(600, 1150, 1500, 2350) },
      { name: "Malai Boti Pizza", price: 600, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(600, 1250, 1600, 2500) },
      { name: "Vegetable Pizza", price: 500, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(500, 1100, 1400, 2200) },
      { name: "Achari Pizza", price: 600, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(600, 1150, 1600, 2500) },
      { name: "Two in One Pizza", price: 700, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(700, 1350, 1700, 2500) },
      { name: "Cheese Pizza", price: 600, category: "Signature Pizza", isFeatured: false, variants: pizzaVariants(600, 1150, 1500, 2350) },

      // 2 - SPECIAL EDITION
      { name: "Spring Roll", price: 550, category: "Special Edition", isFeatured: false },
      { name: "Pizza Partha", price: 500, category: "Special Edition", isFeatured: true },

      // 3 - FRIED ITEMS
      { name: "Thai Piece", price: 250, category: "Fried Items", isFeatured: false },
      { name: "Leg Piece", price: 380, category: "Fried Items", isFeatured: false },
      { name: "Chest Piece", price: 480, category: "Fried Items", isFeatured: false },
      { name: "Nuggets", price: 300, category: "Fried Items", isFeatured: false, variants: [{ id: "5", name: "5 pcs", priceDelta: 0 }, { id: "10", name: "10 pcs", priceDelta: 300 }] },
      { name: "Crispy Wings", price: 300, category: "Fried Items", isFeatured: true, variants: [{ id: "5", name: "5 pcs", priceDelta: 0 }, { id: "10", name: "10 pcs", priceDelta: 300 }] },
      { name: "Oven Baked Wings", price: 360, category: "Fried Items", isFeatured: false, variants: [{ id: "6", name: "6 pcs", priceDelta: 0 }, { id: "12", name: "12 pcs", priceDelta: 340 }] },
      { name: "French Fries", price: 150, category: "Fried Items", isFeatured: false, variants: [{ id: "s", name: "Small", priceDelta: 0 }, { id: "m", name: "Medium", priceDelta: 50 }, { id: "l", name: "Large", priceDelta: 150 }] },
      { name: "Mayo Fries", price: 250, category: "Fried Items", isFeatured: false },
      { name: "Loaded Fries", price: 500, category: "Fried Items", isFeatured: true, variants: [{ id: "r", name: "Regular", priceDelta: 0 }, { id: "l", name: "Large", priceDelta: 300 }] },

      // 4 - SHAWARMA, ROLLS & PASTA
      { name: "K.K Special Shawarma", price: 250, category: "Shawarma, Rolls & Pasta", isFeatured: true },
      { name: "Chicken Shawarma", price: 180, category: "Shawarma, Rolls & Pasta", isFeatured: false },
      { name: "Zinger Shawarma", price: 320, category: "Shawarma, Rolls & Pasta", isFeatured: false },
      { name: "Chicken Chessy Shawarma", price: 250, category: "Shawarma, Rolls & Pasta", isFeatured: false },
      { name: "Zinger Partha Roll", price: 380, category: "Shawarma, Rolls & Pasta", isFeatured: false },
      { name: "Chicken Partha Roll", price: 300, category: "Shawarma, Rolls & Pasta", isFeatured: false },
      { name: "Platter Shawarma", price: 400, category: "Shawarma, Rolls & Pasta", isFeatured: false },
      { name: "Macaroni Pasta", price: 500, category: "Shawarma, Rolls & Pasta", isFeatured: false, variants: [{ id: "r", name: "Regular", priceDelta: 0 }, { id: "l", name: "Large", priceDelta: 300 }] },
      { name: "Chicken Chessy Pasta", price: 550, category: "Shawarma, Rolls & Pasta", isFeatured: true, variants: [{ id: "r", name: "Regular", priceDelta: 0 }, { id: "l", name: "Large", priceDelta: 250 }] },

      // 5 - BURGERS
      { name: "K.K Special Burger", price: 600, category: "Burgers", isFeatured: true },
      { name: "Beef Burger", price: 700, category: "Burgers", isFeatured: false },
      { name: "Zinger Burger", price: 380, category: "Burgers", isFeatured: true },
      { name: "Chappli Burger", price: 300, category: "Burgers", isFeatured: false },
      { name: "Peety Burger", price: 300, category: "Burgers", isFeatured: false },
      { name: "Aflatoon Burger", price: 750, category: "Burgers", isFeatured: false },
      { name: "Turkish Burger", price: 550, category: "Burgers", isFeatured: false },
      { name: "Chicken Burger", price: 270, category: "Burgers", isFeatured: false },
      { name: "Fish Burger", price: 700, category: "Burgers", isFeatured: false },

      // 6 - ARABIC MANDI PLATTER
      { name: "Full Mandi Platter & B.B.Q", price: 3000, category: "Arabic Mandi Platter", isFeatured: true },
      { name: "Half Mandi Platter", price: 1500, category: "Arabic Mandi Platter", isFeatured: false },

      // DEALS MENU
      { name: "Deal 01: 1 Zinger + Fries + Drink", price: 580, category: "Deals", isFeatured: true },
      { name: "Deal 02: 1 Peety + Fries + Drink", price: 490, category: "Deals", isFeatured: false },
      { name: "Deal 03: 1 Zinger + 1 Chappli + Fries + 2 Drink", price: 950, category: "Deals", isFeatured: false },
      { name: "Deal 04: 1 Peety + 1 Chappli + 1 Ltr", price: 720, category: "Deals", isFeatured: false },
      { name: "Deal 05: 5 Wings + 5 Nuggets + 5 Fries + 1 Ltr", price: 1000, category: "Deals", isFeatured: false },
      { name: "Deal 06: Pizza Paratha + Turkish + 1 Ltr", price: 1190, category: "Deals", isFeatured: false },
      { name: "Deal 10: 2 Med Pizza + 10 Wings + 1.5 Ltr", price: 2850, category: "Deals", isFeatured: true },
      { name: "Deal 11: 2 Small Pizza + 2 Zinger + 1.5 Ltr", price: 1950, category: "Deals", isFeatured: false },
      { name: "Deal 12: 1 Large Pizza + 2 Zinger + 1.5 Ltr", price: 2300, category: "Deals", isFeatured: false },
      { name: "Deal 13: 4 Zinger + 1.5 Ltr", price: 1650, category: "Deals", isFeatured: false },
      { name: "Deal 14: 2 Med Pizza + 1.5 Ltr", price: 2250, category: "Deals", isFeatured: false },
      { name: "Deal 15: 1 Large + 1 Med Pizza + 1.5 Ltr", price: 2650, category: "Deals", isFeatured: false },
      { name: "Deal 16: 1 Large Pizza + 5W + 5N + 5F + 1.5 Ltr", price: 2450, category: "Deals", isFeatured: false },
      { name: "Deal 17: 1 Small Pizza + 2 Zinger + 1 Ltr", price: 1450, category: "Deals", isFeatured: false },
      { name: "Deal 18: 2 Small Pizza + 1 Ltr", price: 1320, category: "Deals", isFeatured: false },
      { name: "Deal 19: 2 Small Pizza + 2 Zinger + 1 Ltr", price: 2050, category: "Deals", isFeatured: false },
      { name: "Deal 20: 1 Large Pizza + 4 Zinger + 1.5 Ltr", price: 3100, category: "Deals", isFeatured: false },
      { name: "Deal 21: Spring Roll + Fajita Large + 1.5 Ltr", price: 2150, category: "Deals", isFeatured: false },

      // MID NIGHT SPECIAL (11 PM - 3 AM)
      { name: "Midnight 16: 1 Med Pizza + 1 Ltr", price: 1100, category: "Mid Night Special", isFeatured: false },
      { name: "Midnight 17: 1 Large Pizza + 1.5 Ltr", price: 1600, category: "Mid Night Special", isFeatured: false },
      { name: "Midnight 18: 4 Zinger + 1.5 Ltr", price: 1650, category: "Mid Night Special", isFeatured: false },
      { name: "Midnight 19: 2 Large Pizza + 20 Wings + 2x 1.5 Ltr", price: 4350, category: "Mid Night Special", isFeatured: true },
    ];

    let inserted = 0;
    for (const p of products) {
      const exists = await prisma.product.findFirst({ where: { name: p.name } });
      if (!exists) {
        await prisma.product.create({
          data: {
            name: p.name,
            price: p.price,
            categoryId: catMap[p.category],
            availability: "available",
            isFeatured: p.isFeatured,
            variants: p.variants ?? undefined,
          },
        });
        inserted++;
      }
    }

    return NextResponse.json({
      success: true,
      categories: Object.keys(catMap).length,
      productsInserted: inserted,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Seed failed", details: String(error) },
      { status: 500 }
    );
  }
}
