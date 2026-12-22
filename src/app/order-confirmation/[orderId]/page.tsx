"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { CustomerShell } from "@/components/CustomerShell";

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <CustomerShell>
      <div className="mx-auto max-w-lg rounded-2xl border border-brand-border bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />
        <h1 className="mt-4 text-2xl font-extrabold text-brand-text">
          Order Placed Successfully!
        </h1>
        <p className="mt-2 text-sm text-brand-muted">
          Thank you for ordering with FAST FOOD. Your order reference is{" "}
          <span className="font-bold text-brand-text">{orderId}</span>.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/orders"
            className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700"
          >
            Track Order
          </Link>
          <Link
            href="/menu"
            className="rounded-xl border border-brand-border px-6 py-3 text-sm font-bold text-brand-text hover:bg-brand-background"
          >
            Order More
          </Link>
        </div>
      </div>
    </CustomerShell>
  );
}
