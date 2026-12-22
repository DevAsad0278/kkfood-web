import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { customerApi } from "@/services/api";
import { formatPKR } from "@shared/utils/format";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@shared/constants/tokens";

const TRACKING_STEPS = [
  "placed",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
  "delivered",
] as const;

export function OrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => customerApi.getOrderById(orderId || ""),
    enabled: Boolean(orderId),
  });

  if (isLoading) {
    return <div className="h-64 animate-pulse rounded-2xl bg-brand-border/50" />;
  }

  if (!order) {
    return (
      <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
        <p className="font-bold">Order not found</p>
        <Link to="/orders" className="mt-3 inline-block text-sm text-brand-primary">
          Back to Orders
        </Link>
      </div>
    );
  }

  const currentStepIndex = TRACKING_STEPS.indexOf(
    order.status as (typeof TRACKING_STEPS)[number]
  );

  return (
    <div className="space-y-6">
      <Link
        to="/orders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </Link>

      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-4">
          <div>
            <h1 className="text-xl font-extrabold text-brand-text">
              Order {order.orderNumber}
            </h1>
            <p className="text-xs text-brand-muted">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold ${
              ORDER_STATUS_COLORS[order.status] || ""
            }`}
          >
            {ORDER_STATUS_LABELS[order.status] || order.status}
          </span>
        </div>

        {/* Live Tracking Stepper */}
        {order.status !== "cancelled" && (
          <div className="my-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {TRACKING_STEPS.map((step, idx) => {
              const completed = idx <= currentStepIndex;
              return (
                <div key={step} className="flex flex-col items-center text-center">
                  <CheckCircle2
                    className={`h-6 w-6 ${
                      completed ? "text-brand-primary" : "text-brand-border"
                    }`}
                  />
                  <span
                    className={`mt-1 text-[11px] font-semibold ${
                      completed ? "text-brand-text" : "text-brand-muted"
                    }`}
                  >
                    {ORDER_STATUS_LABELS[step]}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Items */}
        <div className="space-y-3 border-t border-brand-border pt-4">
          <h2 className="text-sm font-bold text-brand-text">Order Items</h2>
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <div>
                <span className="font-semibold">
                  {item.quantity}x {item.productName}
                </span>
                {item.variantName && (
                  <span className="ml-2 text-xs text-brand-muted">
                    ({item.variantName})
                  </span>
                )}
              </div>
              <span className="font-semibold">
                {formatPKR(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
          <div className="flex justify-between border-t border-brand-border pt-3 text-base font-extrabold">
            <span>Total</span>
            <span className="text-brand-primary">{formatPKR(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
