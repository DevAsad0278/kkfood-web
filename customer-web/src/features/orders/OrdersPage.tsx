import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ChevronRight, Clock } from "lucide-react";
import { customerApi } from "@/services/api";
import { formatPKR } from "@shared/utils/format";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@shared/constants/tokens";

export function OrdersPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["my-orders"],
    queryFn: customerApi.getOrders,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-brand-text">My Orders</h1>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-28 animate-pulse rounded-2xl bg-brand-border/50"
            />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
          <p className="font-semibold">No orders yet</p>
          <Link
            to="/menu"
            className="mt-4 inline-block rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white"
          >
            Order Now
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/orders/${order.id}`}
              className="flex items-center justify-between rounded-2xl border border-brand-border bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-brand-text">
                    {order.orderNumber}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      ORDER_STATUS_COLORS[order.status] || ""
                    }`}
                  >
                    {ORDER_STATUS_LABELS[order.status] || order.status}
                  </span>
                </div>
                <p className="text-xs text-brand-muted">
                  {order.items.map((i) => `${i.quantity}x ${i.productName}`).join(", ")}
                </p>
                <p className="flex items-center gap-1 text-xs text-brand-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="whitespace-nowrap font-bold text-brand-primary">
                  {formatPKR(order.total)}
                </span>
                <ChevronRight className="h-5 w-5 text-brand-muted" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
