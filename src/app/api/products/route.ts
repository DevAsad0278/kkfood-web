import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { devProducts } from "@/lib/devStore";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get("categoryId");

  try {
    const products = await prisma.product.findMany({
      where: categoryId ? { categoryId } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch {
    const filtered = categoryId
      ? devProducts.filter((p) => p.categoryId === categoryId)
      : devProducts;
    return NextResponse.json(filtered);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const created = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description || null,
        imageUrl: body.imageUrl || null,
        price: Number(body.price),
        salePrice: body.salePrice ? Number(body.salePrice) : null,
        categoryId: body.categoryId,
        availability: body.availability ?? "available",
        isFeatured: body.isFeatured ?? false,
        prepTimeMinutes: Number(body.prepTimeMinutes ?? 15),
        variants: body.variants ?? undefined,
        addons: body.addons ?? undefined,
      },
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    const created = {
      id: `p-${Date.now()}`,
      name: body.name,
      description: body.description || undefined,
      imageUrl: body.imageUrl || undefined,
      price: Number(body.price),
      salePrice: body.salePrice ? Number(body.salePrice) : null,
      categoryId: body.categoryId || "cat-burgers",
      availability: "available" as const,
      isFeatured: true,
    };
    devProducts.unshift(created);
    return NextResponse.json(created, { status: 201 });
  }
}
