import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { crmApi } from "@/services/crmApi";
import { formatPKR } from "@shared/utils/format";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@shared/constants/tokens";

export function CrmOrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { data: order } = useQuery({
    queryKey: ["crm-order", orderId],
    queryFn: () => crmApi.getOrderById(orderId || ""),
    enabled: Boolean(orderId),
  });

  if (!order) {
    return (
      <div className="rounded-2xl border border-brand-border bg-white p-8 text-center">
        <p className="font-bold">Order not found</p>
        <Link to="/orders" className="mt-2 inline-block text-sm text-brand-primary">
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/orders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </Link>

      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <div>
            <h1 className="text-xl font-extrabold">{order.orderNumber}</h1>
            <p className="text-sm text-brand-muted">
              {order.customerName} • {order.customerPhone}
            </p>
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold ${
              ORDER_STATUS_COLORS[order.status] || ""
            }`}
          >
            {ORDER_STATUS_LABELS[order.status]}
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.quantity}x {item.productName}{" "}
                {item.variantName ? `(${item.variantName})` : ""}
              </span>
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
