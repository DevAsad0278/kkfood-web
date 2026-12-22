"use client";

import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CategorySummary, ProductSummary } from "@shared/types";
import { CustomerShell } from "@/components/CustomerShell";
import { ProductCard } from "@/components/ProductCard";

function MenuContent({ categoryId }: { categoryId?: string }) {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").toLowerCase();

  const { data: categories = [] } = useQuery<CategorySummary[]>({
    queryKey: ["categories"],
    queryFn: () => fetch("/api/categories").then((r) => r.json()),
  });

  const { data: products = [], isLoading } = useQuery<ProductSummary[]>({
    queryKey: ["products", categoryId],
    queryFn: () =>
      fetch(
        categoryId ? `/api/products?categoryId=${categoryId}` : "/api/products"
      ).then((r) => r.json()),
  });

  const safeCategories = Array.isArray(categories) ? categories : [];
  const safeProducts = Array.isArray(products) ? products : [];

  const filteredProducts = query
    ? safeProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query))
      )
    : safeProducts;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-text">
          {categoryId
            ? safeCategories.find((c) => c.id === categoryId)?.name || "Menu"
            : "Full Menu"}
        </h1>
        {query && (
          <p className="mt-1 text-sm text-brand-muted">
            Showing results for &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
        <Link
          href="/menu"
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
            !categoryId
              ? "bg-brand-primary text-white"
              : "border border-brand-border bg-white text-brand-text hover:bg-brand-background"
          }`}
        >
          All Items
        </Link>
        {safeCategories.map((cat) => (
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
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
          <p className="text-base font-semibold text-brand-text">
            No items found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <CustomerShell>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-border/50" />}>
        <MenuContent />
      </Suspense>
    </CustomerShell>
  );
}
