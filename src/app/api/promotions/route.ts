import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { devPromotions } from "@/lib/devStore";

export async function GET() {
  try {
    const promos = await prisma.promotion.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(promos);
  } catch {
    return NextResponse.json(devPromotions);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const created = await prisma.promotion.create({
      data: {
        title: body.title,
        subtitle: body.subtitle,
        badgeText: body.badgeText || null,
        discountCode: body.discountCode || null,
        isActive: body.isActive ?? true,
      },
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    const created = {
      id: `promo-${Date.now()}`,
      title: body.title,
      subtitle: body.subtitle,
      discountCode: body.discountCode || undefined,
      isActive: true,
    };
    devPromotions.unshift(created);
    return NextResponse.json(created, { status: 201 });
  }
}
