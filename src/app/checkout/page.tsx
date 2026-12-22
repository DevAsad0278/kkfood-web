"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCartStore } from "@/store/cartStore";
import { formatPKR } from "@shared/utils/format";
import { CustomerShell } from "@/components/CustomerShell";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Full name is required"),
  customerPhone: z.string().min(10, "Valid phone number is required"),
  orderType: z.enum(["delivery", "pickup", "dine_in"]),
  deliveryAddress: z.string().optional(),
  tableNumber: z.string().optional(),
  paymentMethod: z.enum(["cash", "card", "online"]),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, discountAmount, tableNumber, getSubtotal, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = subtotal >= 1500 || subtotal === 0 ? 0 : 150;
  const total = Math.max(0, subtotal + deliveryFee - discountAmount);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "Ali Raza",
      customerPhone: "+92 300 1234567",
      orderType: tableNumber ? "dine_in" : "delivery",
      deliveryAddress: "House 42, Street 7, Gulberg III, Lahore",
      tableNumber: tableNumber || "",
      paymentMethod: "cash",
    },
  });

  const orderType = watch("orderType");

  const onSubmit = async (values: CheckoutFormValues) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          subtotal,
          deliveryFee,
          discount: discountAmount,
          total,
          items: items.map((i) => ({
            productId: i.productId,
            productName: i.name,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            variantName: i.variantName,
            addons: i.addons,
            notes: i.notes,
          })),
        }),
      });
      const data = await res.json();
      clearCart();
      router.push(`/order-confirmation/${data.id || "ord-new"}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <CustomerShell>
        <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
          <p className="text-lg font-bold">Your cart is empty</p>
          <button
            type="button"
            onClick={() => router.push("/menu")}
            className="mt-4 rounded-xl bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white"
          >
            Go to Menu
          </button>
        </div>
      </CustomerShell>
    );
  }

  return (
    <CustomerShell>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="space-y-6 rounded-2xl border border-brand-border bg-white p-6 shadow-sm lg:col-span-2">
          <h1 className="text-2xl font-extrabold text-brand-text">Checkout</h1>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Full Name
              </label>
              <input
                {...register("customerName")}
                className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.customerName.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Phone Number
              </label>
              <input
                {...register("customerPhone")}
                className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
              />
              {errors.customerPhone && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.customerPhone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Order Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { value: "delivery", label: "Delivery" },
                  { value: "pickup", label: "Self Pickup" },
                  { value: "dine_in", label: "Dine-In" },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.value}
                  className={`cursor-pointer rounded-xl border p-3 text-center text-sm font-semibold transition ${
                    orderType === opt.value
                      ? "border-brand-primary bg-red-50 text-brand-primary"
                      : "border-brand-border bg-white text-brand-text"
                  }`}
                >
                  <input
                    type="radio"
                    value={opt.value}
                    {...register("orderType")}
                    className="sr-only"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          {orderType === "delivery" && (
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Delivery Address
              </label>
              <textarea
                rows={2}
                {...register("deliveryAddress")}
                className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
          )}

          {orderType === "dine_in" && (
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Table Number
              </label>
              <input
                {...register("tableNumber")}
                placeholder="e.g. T-04"
                className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { value: "cash", label: "Cash" },
                  { value: "card", label: "Card" },
                  { value: "online", label: "Online Pay" },
                ] as const
              ).map((pm) => (
                <label
                  key={pm.value}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-brand-border p-3 text-sm font-medium"
                >
                  <input
                    type="radio"
                    value={pm.value}
                    {...register("paymentMethod")}
                    className="accent-brand-primary"
                  />
                  {pm.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="h-fit space-y-4 rounded-2xl border border-brand-border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">Order Total</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-brand-muted">
              <span>Items ({items.length})</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-brand-muted">
              <span>Delivery</span>
              <span>
                {deliveryFee === 0 ? "FREE" : formatPKR(deliveryFee)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{formatPKR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-brand-border pt-3 text-base font-extrabold">
              <span>Total</span>
              <span className="text-brand-primary">{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-brand-primary py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
          >
            {isSubmitting
              ? "Placing Order..."
              : `Place Order — ${formatPKR(total)}`}
          </button>
        </div>
      </form>
    </CustomerShell>
  );
}
