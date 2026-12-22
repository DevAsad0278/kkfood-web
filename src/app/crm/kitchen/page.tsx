"use client";

import { useQuery } from "@tanstack/react-query";
import type { OrderSummary } from "@shared/types";
import { CrmShell } from "@/components/CrmShell";

export default function CrmKitchenPage() {
  const { data: orders = [] } = useQuery<OrderSummary[]>({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then((r) => r.json()),
  });

  const kitchenOrders = orders.filter(
    (o) =>
      o.status === "placed" ||
      o.status === "confirmed" ||
      o.status === "preparing"
  );

  return (
    <CrmShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold">Kitchen Display (KDS)</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {kitchenOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border-2 border-brand-accent bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-brand-border pb-2">
                <span className="text-lg font-extrabold text-brand-primary">
                  {order.orderNumber}
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase text-amber-800">
                  {order.orderType.replace("_", " ")}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm">
                {order.items?.map((item) => (
                  <li key={item.id} className="font-semibold">
                    {item.quantity}x {item.productName}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </CrmShell>
  );
}
