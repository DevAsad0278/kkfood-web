import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { devProducts } from "@/lib/devStore";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      const dev = devProducts.find((p) => p.id === id);
      if (dev) return NextResponse.json(dev);
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch {
    const dev = devProducts.find((p) => p.id === id);
    if (dev) return NextResponse.json(dev);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  try {
    const updated = await prisma.product.update({
      where: { id },
      data: body,
    });
    return NextResponse.json(updated);
  } catch {
    const idx = devProducts.findIndex((p) => p.id === id);
    if (idx !== -1) {
      devProducts[idx] = { ...devProducts[idx], ...body };
      return NextResponse.json(devProducts[idx]);
    }
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch {
    const idx = devProducts.findIndex((p) => p.id === id);
    if (idx !== -1) {
      devProducts.splice(idx, 1);
      return NextResponse.json({ deleted: true });
    }
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
