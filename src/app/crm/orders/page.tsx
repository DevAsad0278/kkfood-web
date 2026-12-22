"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, X, MapPin, Phone, User, CreditCard } from "lucide-react";
import type { OrderStatus, OrderSummary } from "@shared/types";
import { formatPKR } from "@shared/utils/format";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@shared/constants/tokens";
import { CrmShell } from "@/components/CrmShell";

const STATUS_OPTIONS: OrderStatus[] = [
  "placed",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

export default function CrmOrdersPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<OrderSummary | null>(null);

  const { data: orders = [], isLoading } = useQuery<OrderSummary[]>({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then((r) => r.json()),
    refetchInterval: 3000,
  });

  const safeOrders = Array.isArray(orders) ? orders : [];

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }).then((r) => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  const filtered =
    statusFilter === "all"
      ? safeOrders
      : safeOrders.filter((o) => o.status === statusFilter);

  return (
    <CrmShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-extrabold text-brand-text">
            Order Management
          </h1>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-brand-border bg-white px-3 py-2 text-sm font-medium focus:border-brand-primary focus:outline-none"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {ORDER_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-brand-border bg-brand-background text-xs font-bold uppercase text-brand-muted">
              <tr>
                <th className="px-4 py-3">Order #</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Update</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-brand-muted">
                    Loading orders...
                  </td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-brand-background/50">
                    <td className="px-4 py-3 font-bold text-brand-primary">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{order.customerName}</div>
                      <div className="text-xs text-brand-muted">
                        {order.customerPhone}
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize">
                      {order.orderType.replace("_", " ")}
                      {order.tableNumber ? ` (${order.tableNumber})` : ""}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-bold">
                      {formatPKR(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          ORDER_STATUS_COLORS[order.status] || ""
                        }`}
                      >
                        {ORDER_STATUS_LABELS[order.status] || order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        disabled={statusMutation.isPending}
                        onChange={(e) =>
                          statusMutation.mutate({
                            id: order.id,
                            status: e.target.value as OrderStatus,
                          })
                        }
                        className="rounded-lg border border-brand-border bg-white px-2 py-1 text-xs font-medium"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {ORDER_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 rounded-lg border border-brand-border px-2.5 py-1 text-xs font-semibold text-brand-text hover:bg-brand-background"
                      >
                        <Eye className="h-3.5 w-3.5" /> Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer & Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-brand-border bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-brand-text">
                  Order {selectedOrder.orderNumber}
                </h2>
                <p className="text-xs text-brand-muted">
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-1 text-brand-muted hover:bg-brand-background"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-brand-primary" />
                <span className="font-semibold">Customer:</span>
                <span>{selectedOrder.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-primary" />
                <span className="font-semibold">Phone:</span>
                <span>{selectedOrder.customerPhone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <div>
                  <span className="font-semibold">
                    {selectedOrder.orderType === "dine_in"
                      ? "Table / Dine-In:"
                      : "Delivery Address:"}
                  </span>{" "}
                  <span>
                    {selectedOrder.tableNumber
                      ? `Table ${selectedOrder.tableNumber}`
                      : selectedOrder.deliveryAddress || "Self Pickup / Walk-in"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-brand-primary" />
                <span className="font-semibold">Payment:</span>
                <span className="capitalize">
                  {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-brand-border pt-3 text-sm">
              <h3 className="font-bold text-brand-text">Items</h3>
              {selectedOrder.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>
                    {item.quantity}x {item.productName}
                    {item.variantName ? ` (${item.variantName})` : ""}
                  </span>
                  <span className="font-semibold">
                    {formatPKR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between border-t border-brand-border pt-2 text-base font-extrabold">
                <span>Total</span>
                <span className="text-brand-primary">
                  {formatPKR(selectedOrder.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </CrmShell>
  );
}
