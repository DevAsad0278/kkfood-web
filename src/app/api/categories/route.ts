import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { devCategories } from "@/lib/devStore";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json(categories);
  } catch {
    return NextResponse.json(devCategories);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const created = await prisma.category.create({
      data: {
        name: body.name,
        imageUrl: body.imageUrl || null,
        isActive: body.isActive ?? true,
        sortOrder: Number(body.sortOrder ?? 0),
      },
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    const created = {
      id: `cat-${Date.now()}`,
      name: body.name,
      imageUrl: body.imageUrl || undefined,
      isActive: true,
      sortOrder: devCategories.length + 1,
    };
    devCategories.push(created);
    return NextResponse.json(created, { status: 201 });
  }
}
