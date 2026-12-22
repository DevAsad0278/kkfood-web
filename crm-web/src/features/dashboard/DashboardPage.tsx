import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ShoppingBag,
  TrendingUp,
  Clock,
  UtensilsCrossed,
} from "lucide-react";
import { crmApi } from "@/services/crmApi";
import { formatPKR } from "@shared/utils/format";
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@shared/constants/tokens";

const REVENUE_DATA = [
  { day: "Mon", revenue: 42000 },
  { day: "Tue", revenue: 38500 },
  { day: "Wed", revenue: 51000 },
  { day: "Thu", revenue: 47200 },
  { day: "Fri", revenue: 68900 },
  { day: "Sat", revenue: 84500 },
  { day: "Sun", revenue: 79200 },
];

export function DashboardPage() {
  const { data: orders = [] } = useQuery({
    queryKey: ["crm-orders"],
    queryFn: crmApi.getOrders,
  });

  const { data: products = [] } = useQuery({
    queryKey: ["crm-products"],
    queryFn: crmApi.getProducts,
  });

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const activeOrders = orders.filter(
    (o) => o.status !== "delivered" && o.status !== "cancelled"
  );

  const kpis = [
    {
      label: "Today's Orders",
      value: orders.length.toString(),
      icon: ShoppingBag,
      color: "text-brand-primary bg-red-50",
    },
    {
      label: "Today's Revenue",
      value: formatPKR(totalRevenue),
      icon: TrendingUp,
      color: "text-green-700 bg-green-50",
    },
    {
      label: "Active Queue",
      value: activeOrders.length.toString(),
      icon: Clock,
      color: "text-amber-700 bg-amber-50",
    },
    {
      label: "Menu Items",
      value: products.length.toString(),
      icon: UtensilsCrossed,
      color: "text-blue-700 bg-blue-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-brand-text">Dashboard</h1>
        <Link
          to="/orders"
          className="rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          View All Orders
        </Link>
      </div>

      {/* KPI Cards */}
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
              <p className="text-xs font-medium text-brand-muted">{kpi.label}</p>
              <p className="text-xl font-extrabold text-brand-text">
                {kpi.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Chart */}
        <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="mb-4 text-base font-bold text-brand-text">
            Weekly Revenue (PKR)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA}>
                <XAxis dataKey="day" stroke="#77716D" fontSize={12} />
                <YAxis stroke="#77716D" fontSize={12} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#D63B27" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Order Queue */}
        <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-bold text-brand-text">
            Live Order Queue
          </h2>
          <div className="space-y-3">
            {activeOrders.map((order) => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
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
  );
}
