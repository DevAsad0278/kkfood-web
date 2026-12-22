"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  ShoppingBag,
  TrendingUp,
  Wallet,
  DollarSign,
} from "lucide-react";
import type { OrderSummary } from "@shared/types";
import { formatPKR } from "@shared/utils/format";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@shared/constants/tokens";
import { CrmShell } from "@/components/CrmShell";

const FINANCIAL_DATA = [
  { day: "Mon", revenue: 42000, expenses: 18500, profit: 23500 },
  { day: "Tue", revenue: 38500, expenses: 16200, profit: 22300 },
  { day: "Wed", revenue: 51000, expenses: 21000, profit: 30000 },
  { day: "Thu", revenue: 47200, expenses: 19400, profit: 27800 },
  { day: "Fri", revenue: 68900, expenses: 25000, profit: 43900 },
  { day: "Sat", revenue: 84500, expenses: 29500, profit: 55000 },
  { day: "Sun", revenue: 79200, expenses: 27000, profit: 52200 },
];

export default function CrmDashboardPage() {
  const { data: orders = [] } = useQuery<OrderSummary[]>({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then((r) => r.json()),
  });

  const { data: expenses = [] } = useQuery<{ amount: number }[]>({
    queryKey: ["expenses"],
    queryFn: () => fetch("/api/expenses").then((r) => r.json()),
  });

  const safeOrders = Array.isArray(orders) ? orders : [];
  const safeExpenses = Array.isArray(expenses) ? expenses : [];

  const totalRevenue = safeOrders.reduce((s, o) => s + o.total, 0);
  const totalExpenses = safeExpenses.reduce((s, e) => s + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const activeOrders = safeOrders.filter(
    (o) => o.status !== "delivered" && o.status !== "cancelled"
  );

  const kpis = [
    {
      label: "Total Orders",
      value: safeOrders.length.toString(),
      icon: ShoppingBag,
      color: "text-brand-primary bg-red-50",
    },
    {
      label: "Gross Revenue",
      value: formatPKR(totalRevenue),
      icon: TrendingUp,
      color: "text-blue-700 bg-blue-50",
    },
    {
      label: "Daily Expenses",
      value: formatPKR(totalExpenses),
      icon: Wallet,
      color: "text-amber-700 bg-amber-50",
    },
    {
      label: "Net Profit",
      value: formatPKR(netProfit),
      icon: DollarSign,
      color: netProfit >= 0 ? "text-green-700 bg-green-50" : "text-red-700 bg-red-50",
    },
  ];

  return (
    <CrmShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-brand-text">
              Dashboard Overview
            </h1>
            <p className="text-sm text-brand-muted">
              Real-time revenue, expenses, and net profit summary.
            </p>
          </div>
          <Link
            href="/crm/orders"
            className="rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            View All Orders
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex items-center gap-4 rounded-2xl border border-brand-border bg-white p-4 shadow-sm"
            >
              <div className={`rounded-xl p-3 ${kpi.color}`}>
                <kpi.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-brand-muted">
                  {kpi.label}
                </p>
                <p className="text-xl font-extrabold text-brand-text">
                  {kpi.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm lg:col-span-2">
            <h2 className="mb-4 text-base font-bold text-brand-text">
              Weekly Financial Overview: Revenue vs. Expenses &amp; Profit (PKR)
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FINANCIAL_DATA}>
                  <XAxis dataKey="day" stroke="#77716D" fontSize={12} />
                  <YAxis stroke="#77716D" fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" name="Revenue" fill="#D63B27" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" name="Expenses" fill="#F4A340" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profit" name="Net Profit" fill="#16A34A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-base font-bold text-brand-text">
              Live Order Queue
            </h2>
            <div className="space-y-3">
              {activeOrders.map((order) => (
                <Link
                  key={order.id}
                  href="/crm/orders"
                  className="block rounded-xl border border-brand-border p-3 transition hover:bg-brand-background"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-brand-text">
                      {order.orderNumber}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                        ORDER_STATUS_COLORS[order.status] || ""
                      }`}
                    >
                      {ORDER_STATUS_LABELS[order.status] || order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-brand-muted">
                    {order.customerName} • {formatPKR(order.total)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CrmShell>
  );
}
