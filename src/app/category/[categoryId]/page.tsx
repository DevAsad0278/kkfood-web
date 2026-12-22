"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import type { CategorySummary, ProductSummary } from "@shared/types";
import { CustomerShell } from "@/components/CustomerShell";
import { ProductCard } from "@/components/ProductCard";

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();

  const { data: categories = [] } = useQuery<CategorySummary[]>({
    queryKey: ["categories"],
    queryFn: () => fetch("/api/categories").then((r) => r.json()),
  });

  const { data: products = [], isLoading } = useQuery<ProductSummary[]>({
    queryKey: ["products", categoryId],
    queryFn: () =>
      fetch(`/api/products?categoryId=${categoryId}`).then((r) => r.json()),
  });

  return (
    <CustomerShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-brand-text">
          {categories.find((c) => c.id === categoryId)?.name || "Category"}
        </h1>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          <Link
            href="/menu"
            className="shrink-0 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-text hover:bg-brand-background"
          >
            All Items
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                categoryId === cat.id
                  ? "bg-brand-primary text-white"
                  : "border border-brand-border bg-white text-brand-text hover:bg-brand-background"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-60 animate-pulse rounded-2xl bg-brand-border/50"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </CustomerShell>
  );
}
