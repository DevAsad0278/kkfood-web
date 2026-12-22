"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Minus, Trash2, Printer, Download, Receipt } from "lucide-react";
import type { OrderSummary, ProductSummary } from "@shared/types";
import { formatPKR, getEffectivePrice } from "@shared/utils/format";
import { CrmShell } from "@/components/CrmShell";

interface PosItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
}

export default function CrmPosPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<PosItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderSummary | null>(null);

  const { data: products = [] } = useQuery<ProductSummary[]>({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then((r) => r.json()),
  });

  const safeProducts = Array.isArray(products) ? products : [];
  const filtered = search.trim()
    ? safeProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : safeProducts;

  const addToPos = (p: ProductSummary) => {
    const price = getEffectivePrice(p.price, p.salePrice);
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === p.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === p.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        { productId: p.id, productName: p.name, unitPrice: price, quantity: 1 },
      ];
    });
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, quantity: qty } : i
      )
    );
  };

  const total = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  const handlePlaceManualOrder = async () => {
    if (cart.length === 0) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: "Walk-in Customer",
          customerPhone: "N/A",
          orderType: "dine_in",
          subtotal: total,
          deliveryFee: 0,
          discount: 0,
          total,
          paymentMethod: "cash",
          items: cart,
        }),
      });
      const created = await res.json();
      setLastOrder(created);
      setCart([]);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadSlip = () => {
    if (!lastOrder) return;
    const canvas = document.createElement("canvas");
    const width = 420;
    const height = 260 + lastOrder.items.length * 32;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#292421";
    ctx.font = "bold 18px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("K.K FAST FOOD & RESTAURANT", width / 2, 36);

    ctx.font = "12px Inter, sans-serif";
    ctx.fillStyle = "#77716D";
    ctx.fillText(`Order #${lastOrder.orderNumber} • Walk-in`, width / 2, 58);
    ctx.fillText(new Date(lastOrder.createdAt).toLocaleString(), width / 2, 76);

    ctx.strokeStyle = "#EEE7E1";
    ctx.beginPath();
    ctx.moveTo(24, 94);
    ctx.lineTo(width - 24, 94);
    ctx.stroke();

    let y = 122;
    ctx.fillStyle = "#292421";
    ctx.font = "13px Inter, sans-serif";
    for (const item of lastOrder.items) {
      ctx.textAlign = "left";
      ctx.fillText(`${item.quantity}x ${item.productName}`, 24, y);
      ctx.textAlign = "right";
      ctx.fillText(formatPKR(item.unitPrice * item.quantity), width - 24, y);
      y += 30;
    }

    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(width - 24, y);
    ctx.stroke();

    y += 30;
    ctx.font = "bold 16px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("TOTAL", 24, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#D63B27";
    ctx.fillText(formatPKR(lastOrder.total), width - 24, y);

    ctx.fillStyle = "#77716D";
    ctx.font = "12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Thank you for visiting!", width / 2, y + 40);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `slip-${lastOrder.orderNumber}.png`;
    a.click();
  };

  const handlePrintSlip = () => {
    if (!lastOrder) return;
    const win = window.open("", "_blank", "width=400,height=600");
    if (!win) return;
    const itemsHtml = lastOrder.items
      .map(
        (i) =>
          `<div style="display:flex;justify-content:space-between;margin:6px 0;font-size:13px;">
            <span>${i.quantity}x ${i.productName}</span>
            <strong>${formatPKR(i.unitPrice * i.quantity)}</strong>
          </div>`
      )
      .join("");
    win.document.write(`
      <html>
        <head><title>Receipt ${lastOrder.orderNumber}</title></head>
        <body style="font-family:sans-serif;padding:20px;max-width:320px;margin:0 auto;">
          <h2 style="text-align:center;margin:0;">K.K FAST FOOD & RESTAURANT</h2>
          <p style="text-align:center;font-size:12px;color:#666;margin:4px 0 12px;">
            Order #${lastOrder.orderNumber} • Walk-in<br/>
            ${new Date(lastOrder.createdAt).toLocaleString()}
          </p>
          <hr style="border:none;border-top:1px dashed #ccc;"/>
          ${itemsHtml}
          <hr style="border:none;border-top:1px dashed #ccc;"/>
          <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:bold;margin-top:10px;">
            <span>TOTAL</span>
            <span>${formatPKR(lastOrder.total)}</span>
          </div>
          <p style="text-align:center;font-size:12px;color:#666;margin-top:20px;">Thank you for visiting!</p>
          <script>window.onload = function() { window.print(); }</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <CrmShell>
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Product Picker */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-extrabold text-brand-text">
              Manual POS Order (Walk-in)
            </h1>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search menu..."
              className="w-full rounded-xl border border-brand-border bg-white px-4 py-2 text-sm focus:border-brand-primary focus:outline-none sm:w-64"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filtered.map((p) => {
              const price = getEffectivePrice(p.price, p.salePrice);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => addToPos(p)}
                  className="flex flex-col justify-between rounded-2xl border border-brand-border bg-white p-3 text-left shadow-sm transition hover:border-brand-primary"
                >
                  <span className="line-clamp-2 text-sm font-bold text-brand-text">
                    {p.name}
                  </span>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-brand-primary">
                      {formatPKR(price)}
                    </span>
                    <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-brand-primary">
                      + Add
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bill & Downloadable Slip */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-brand-text">
              <Receipt className="h-5 w-5 text-brand-primary" /> Current Bill
            </h2>

            {cart.length === 0 ? (
              <p className="py-6 text-center text-sm text-brand-muted">
                Tap products on the left to add them to the bill.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <div className="flex-1">
                      <div className="font-semibold">{item.productName}</div>
                      <div className="text-xs text-brand-muted">
                        {formatPKR(item.unitPrice)} each
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateQty(item.productId, item.quantity - 1)
                        }
                        className="rounded border border-brand-border p-1"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQty(item.productId, item.quantity + 1)
                        }
                        className="rounded border border-brand-border p-1"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, 0)}
                        className="ml-1 text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between border-t border-brand-border pt-3 text-base font-extrabold">
                  <span>Total</span>
                  <span className="text-brand-primary">{formatPKR(total)}</span>
                </div>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handlePlaceManualOrder}
                  className="w-full rounded-xl bg-brand-primary py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {submitting ? "Generating Slip..." : "Complete Order & Generate Slip"}
                </button>
              </div>
            )}
          </div>

          {/* Generated Slip */}
          {lastOrder && (
            <div className="rounded-2xl border-2 border-dashed border-brand-primary/40 bg-white p-5 shadow-sm">
              <div className="text-center">
                <h3 className="text-base font-extrabold">
                  K.K FAST FOOD &amp; RESTAURANT
                </h3>
                <p className="text-xs text-brand-muted">
                  Order #{lastOrder.orderNumber} • Walk-in
                </p>
                <p className="text-[11px] text-brand-muted">
                  {new Date(lastOrder.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="my-3 space-y-1.5 border-y border-dashed border-brand-border py-3 text-xs">
                {lastOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      {item.quantity}x {item.productName}
                    </span>
                    <span className="font-semibold">
                      {formatPKR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-sm font-extrabold">
                <span>TOTAL</span>
                <span className="text-brand-primary">
                  {formatPKR(lastOrder.total)}
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSlip}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-primary py-2.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  <Download className="h-4 w-4" /> Download Slip
                </button>
                <button
                  type="button"
                  onClick={handlePrintSlip}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-brand-border px-4 py-2.5 text-xs font-bold hover:bg-brand-background"
                >
                  <Printer className="h-4 w-4" /> Print
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </CrmShell>
  );
}
