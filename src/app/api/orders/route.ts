import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { devOrders } from "@/lib/devStore";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch {
    return NextResponse.json(devOrders);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const count = await prisma.order.count();
    const orderNumber = `kkfood${String(count + 1).padStart(3, "0")}`;
    const created = await prisma.order.create({
      data: {
        orderNumber,
        customerName: body.customerName,
        customerPhone: body.customerPhone,
        orderType: body.orderType ?? "delivery",
        deliveryAddress: body.deliveryAddress,
        tableNumber: body.tableNumber,
        status: "placed",
        subtotal: Number(body.subtotal),
        deliveryFee: Number(body.deliveryFee ?? 0),
        discount: Number(body.discount ?? 0),
        total: Number(body.total),
        paymentMethod: body.paymentMethod ?? "cash",
        paymentStatus: "pending",
        items: {
          create: (body.items || []).map(
            (item: {
              productId: string;
              productName: string;
              quantity: number;
              unitPrice: number;
              variantName?: string;
              addons?: unknown;
              notes?: string;
            }) => ({
              productId: item.productId,
              productName: item.productName,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              variantName: item.variantName,
              addons: item.addons ?? undefined,
              notes: item.notes,
            })
          ),
        },
      },
      include: { items: true },
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    const nextNum = String(devOrders.length + 1).padStart(3, "0");
    const orderNumber = `kkfood${nextNum}`;
    const created = {
      id: orderNumber,
      orderNumber,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      orderType: body.orderType ?? "delivery",
      deliveryAddress: body.deliveryAddress,
      status: "placed" as const,
      items: body.items || [],
      subtotal: Number(body.subtotal),
      deliveryFee: Number(body.deliveryFee ?? 0),
      discount: Number(body.discount ?? 0),
      total: Number(body.total),
      paymentMethod: body.paymentMethod ?? "cash",
      paymentStatus: "pending" as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    devOrders.unshift(created);
    return NextResponse.json(created, { status: 201 });
  }
}
