import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Plus, Edit } from "lucide-react";
import { crmApi } from "@/services/crmApi";
import { formatPKR } from "@shared/utils/format";

export function CrmProductsPage() {
  const queryClient = useQueryClient();
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["crm-products"],
    queryFn: crmApi.getProducts,
  });

  const toggleMutation = useMutation({
    mutationFn: (id: string) => crmApi.toggleProductAvailability(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-products"] });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-brand-text">
          Products Catalog
        </h1>
        <Link
          to="/products/new"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
        >
          <Plus className="h-4 w-4" /> Add Product
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-brand-border bg-brand-background text-xs font-bold uppercase text-brand-muted">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Sale Price</th>
              <th className="px-4 py-3">Availability</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-brand-muted">
                  Loading products...
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="hover:bg-brand-background/50">
                  <td className="px-4 py-3 font-semibold">{p.name}</td>
                  <td className="px-4 py-3">{formatPKR(p.price)}</td>
                  <td className="px-4 py-3">
                    {p.salePrice ? formatPKR(p.salePrice) : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleMutation.mutate(p.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        p.availability === "available"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {p.availability === "available"
                        ? "Available"
                        : "Unavailable"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/products/${p.id}/edit`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                    >
                      <Edit className="h-3.5 w-3.5" /> Edit
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
