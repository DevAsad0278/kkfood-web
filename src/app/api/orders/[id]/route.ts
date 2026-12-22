import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { devOrders } from "@/lib/devStore";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!order) {
      const dev = devOrders.find((o) => o.id === id || o.orderNumber === id);
      if (dev) return NextResponse.json(dev);
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch {
    const dev = devOrders.find((o) => o.id === id || o.orderNumber === id);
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
    const updated = await prisma.order.update({
      where: { id },
      data: { status: body.status },
      include: { items: true },
    });
    return NextResponse.json(updated);
  } catch {
    const idx = devOrders.findIndex((o) => o.id === id || o.orderNumber === id);
    if (idx !== -1) {
      devOrders[idx] = {
        ...devOrders[idx],
        status: body.status,
        updatedAt: new Date().toISOString(),
      };
      return NextResponse.json(devOrders[idx]);
    }
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
