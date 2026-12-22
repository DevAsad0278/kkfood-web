"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import type { ProductSummary } from "@shared/types";
import { formatPKR } from "@shared/utils/format";
import { CrmShell } from "@/components/CrmShell";

export default function CrmProductsPage() {
  const queryClient = useQueryClient();
  const { data: products = [], isLoading } = useQuery<ProductSummary[]>({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then((r) => r.json()),
  });

  const safeProducts = Array.isArray(products) ? products : [];

  const toggleMutation = useMutation({
    mutationFn: (p: ProductSummary) =>
      fetch(`/api/products/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          availability:
            p.availability === "available" ? "unavailable" : "available",
        }),
      }).then((r) => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/products/${id}`, { method: "DELETE" }).then((r) => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const handleDelete = (p: ProductSummary) => {
    if (window.confirm(`Delete "${p.name}"?`)) {
      deleteMutation.mutate(p.id);
    }
  };

  return (
    <CrmShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-brand-text">
            Products Catalog ({safeProducts.length})
          </h1>
          <Link
            href="/crm/products/new"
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
                <th className="px-4 py-3 text-right">Actions</th>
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
                safeProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-brand-background/50">
                    <td className="px-4 py-3 font-semibold">{p.name}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatPKR(p.price)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {p.salePrice ? formatPKR(p.salePrice) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleMutation.mutate(p)}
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
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/crm/products/${p.id}/edit`}
                          className="inline-flex items-center gap-1 rounded-lg border border-brand-border px-2.5 py-1 text-xs font-semibold text-brand-text hover:bg-brand-background"
                        >
                          <Edit className="h-3.5 w-3.5" /> Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          disabled={deleteMutation.isPending}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </CrmShell>
  );
}
