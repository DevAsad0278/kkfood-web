"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPKR } from "@shared/utils/format";
import { CustomerShell } from "@/components/CustomerShell";
import { SafeImage } from "@/components/SafeImage";

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    promoCode,
    discountAmount,
    updateQuantity,
    removeItem,
    applyPromo,
    getSubtotal,
  } = useCartStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const deliveryFee = subtotal >= 1500 || subtotal === 0 ? 0 : 150;
  const total = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyPromo(promoInput)) {
      setPromoMessage("Promo code FAST20 applied!");
    } else {
      setPromoMessage("Invalid promo code. Try FAST20.");
    }
  };

  if (items.length === 0) {
    return (
      <CustomerShell>
        <div className="rounded-2xl border border-brand-border bg-white p-12 text-center shadow-sm">
          <ShoppingBag className="mx-auto h-12 w-12 text-brand-muted opacity-50" />
          <h1 className="mt-4 text-xl font-bold text-brand-text">
            Your cart is empty
          </h1>
          <p className="mt-1 text-sm text-brand-muted">
            Add some delicious burgers, pizzas, or fries to get started.
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-block rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700"
          >
            Browse Menu
          </Link>
        </div>
      </CustomerShell>
    );
  }

  return (
    <CustomerShell>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h1 className="text-2xl font-extrabold text-brand-text">Your Cart</h1>

          <div className="space-y-3">
            {items.map((item) => {
              const addonsTotal = (item.addons || []).reduce(
                (s, a) => s + a.price,
                0
              );
              const itemTotal = (item.unitPrice + addonsTotal) * item.quantity;

              return (
                <div
                  key={item.cartItemId}
                  className="flex gap-4 rounded-2xl border border-brand-border bg-white p-4 shadow-sm"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-background">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-brand-text">
                          {item.name}
                        </h3>
                        {item.variantName && (
                          <p className="text-xs text-brand-muted">
                            {item.variantName}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartItemId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-brand-muted hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-brand-border bg-brand-background">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity - 1)
                          }
                          className="p-1.5 text-brand-text hover:text-brand-primary"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity + 1)
                          }
                          className="p-1.5 text-brand-text hover:text-brand-primary"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="whitespace-nowrap font-bold text-brand-primary">
                        {formatPKR(itemTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="h-fit space-y-4 rounded-2xl border border-brand-border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-brand-text">Order Summary</h2>

          <form onSubmit={handleApplyPromo} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (e.g. FAST20)"
                className="w-full rounded-xl border border-brand-border py-2 pl-9 pr-3 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-brand-text px-4 py-2 text-sm font-semibold text-white hover:bg-black"
            >
              Apply
            </button>
          </form>
          {promoMessage && (
            <p className="text-xs font-medium text-brand-primary">
              {promoMessage}
            </p>
          )}

          <div className="space-y-2 border-t border-brand-border pt-4 text-sm">
            <div className="flex justify-between text-brand-muted">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-brand-muted">
              <span>Delivery Fee</span>
              <span>
                {deliveryFee === 0 ? "FREE" : formatPKR(deliveryFee)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount ({promoCode})</span>
                <span>-{formatPKR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-brand-border pt-3 text-base font-extrabold text-brand-text">
              <span>Total</span>
              <span className="text-brand-primary">{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/checkout")}
            className="w-full rounded-xl bg-brand-primary py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </CustomerShell>
  );
}
