import { useQuery } from "@tanstack/react-query";
import { crmApi } from "@/services/crmApi";
import { formatPKR } from "@shared/utils/format";

export function CrmCategoriesPage() {
  const { data: categories = [] } = useQuery({
    queryKey: ["crm-categories"],
    queryFn: crmApi.getCategories,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Categories</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center justify-between rounded-2xl border border-brand-border bg-white p-4 shadow-sm"
          >
            <span className="font-bold">{cat.name}</span>
            <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
              {cat.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CrmKitchenPage() {
  const { data: orders = [] } = useQuery({
    queryKey: ["crm-orders"],
    queryFn: crmApi.getOrders,
  });

  const kitchenOrders = orders.filter(
    (o) => o.status === "placed" || o.status === "confirmed" || o.status === "preparing"
  );

  return (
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
              {order.items.map((item) => (
                <li key={item.id} className="font-semibold">
                  {item.quantity}x {item.productName}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CrmPromotionsPage() {
  const { data: promos = [] } = useQuery({
    queryKey: ["crm-promotions"],
    queryFn: crmApi.getPromotions,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Promotions &amp; Banners</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {promos.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold">{p.title}</h3>
              {p.discountCode && (
                <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-bold text-brand-primary">
                  {p.discountCode}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-brand-muted">{p.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CrmSimpleModulePage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold text-brand-text">{title}</h1>
      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
        <p className="text-sm text-brand-muted">{description}</p>
        <p className="mt-3 text-xs text-brand-muted">
          Connected to central FAST FOOD backend API ({formatPKR(0)} pending sync).
        </p>
      </div>
    </div>
  );
}
