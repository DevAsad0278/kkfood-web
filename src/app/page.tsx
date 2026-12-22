"use client";

import { useState, useEffect, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bell,
  ShoppingCart,
  MapPin,
  ChevronDown,
  Search,
  SlidersHorizontal,
  ArrowRight,
  Flame,
  Star,
  Check,
  ChefHat,
  Bike,
} from "lucide-react";
import type {
  CategorySummary,
  OrderSummary,
  ProductSummary,
  PromotionBanner,
} from "@shared/types";
import { useCartStore } from "@/store/cartStore";
import { CustomerShell } from "@/components/CustomerShell";
import { ProductCard } from "@/components/ProductCard";
import { SafeImage } from "@/components/SafeImage";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const totalCount = useCartStore((s) => s.getTotalCount());
  const tableNumber = useCartStore((s) => s.tableNumber);
  const setTableNumber = useCartStore((s) => s.setTableNumber);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const t = params.get("table");
      if (t) setTableNumber(t);
    }
  }, [setTableNumber]);

  const { data: categories = [] } = useQuery<CategorySummary[]>({
    queryKey: ["categories"],
    queryFn: () => fetch("/api/categories").then((r) => r.json()),
  });

  const { data: products = [], isLoading } = useQuery<ProductSummary[]>({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then((r) => r.json()),
  });

  const { data: orders = [] } = useQuery<OrderSummary[]>({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then((r) => r.json()),
    refetchInterval: 3000,
  });

  const { data: promotions = [] } = useQuery<PromotionBanner[]>({
    queryKey: ["promotions"],
    queryFn: () => fetch("/api/promotions").then((r) => r.json()),
  });

  const safeCategories = Array.isArray(categories) ? categories : [];
  const safeProducts = Array.isArray(products) ? products : [];
  const safePromotions = Array.isArray(promotions) ? promotions : [];
  const featuredOffer = safePromotions[0];
  const activeOrder = Array.isArray(orders)
    ? orders.find((o) => o.status !== "delivered" && o.status !== "cancelled")
    : undefined;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/menu?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/menu");
    }
  };

  return (
    <CustomerShell>
      <div className="space-y-5 pb-6">
        {/* Compact Red Hero Header */}
        <div className="bg-gradient-to-b from-[#C81E1E] via-[#D63B27] to-[#FFF8F2] px-4 pb-2 pt-3 text-white md:rounded-b-3xl md:px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/KK Fast Food Pizza Café Logo.png"
                alt="K.K Fast Food"
                className="h-9 w-9 rounded-full bg-white object-contain p-0.5 shadow-sm"
              />
              <span className="text-lg font-extrabold italic tracking-tight">
                <span className="text-white">K.K</span>{" "}
                <span className="text-[#FACC15]">FAST FOOD</span>
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/orders"
                aria-label="Notifications"
                className="relative rounded-full p-1.5 hover:bg-white/10"
              >
                <Bell className="h-5 w-5 text-white" />
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-brand-primary">
                  3
                </span>
              </Link>
              <Link
                href="/cart"
                aria-label="Cart"
                className="relative rounded-full p-1.5 hover:bg-white/10"
              >
                <ShoppingCart className="h-5 w-5 text-white" />
                {totalCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-brand-primary">
                    {totalCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                Hi, Welcome Back!
              </h1>
              <p className="text-xs text-white/90">
                What would you like to eat today?
              </p>
            </div>

            {tableNumber && (
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-left backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-white" />
                <span className="text-[11px] font-semibold text-white">
                  Dine-In • Table {tableNumber}
                </span>
              </div>
            )}
          </div>

          <form onSubmit={handleSearchSubmit} className="relative mt-2.5">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, pizza, shawarma..."
              className="w-full rounded-full bg-white py-2.5 pl-10 pr-11 text-sm text-brand-text shadow-md placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
            />
            <button
              type="button"
              onClick={() => router.push("/menu")}
              aria-label="Filter menu"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-text/70 hover:text-brand-primary"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </form>

          {/* Hero Promo Banner (Live from CRM /api/promotions) */}
          <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#A81616] via-[#C81E1E] to-[#991B1B] p-5 text-white shadow-lg">
            <div className="relative z-10 max-w-[62%]">
              <h2 className="text-xl font-extrabold leading-tight sm:text-2xl">
                {featuredOffer ? (
                  featuredOffer.title
                ) : (
                  <>
                    Delicious Food,
                    <br />
                    Delivered{" "}
                    <span className="italic text-[#FACC15]">Fresh!</span>
                  </>
                )}
              </h2>
              <p className="mt-1.5 text-xs text-white/85">
                {featuredOffer?.subtitle ||
                  "Your favourite meals are just a few taps away."}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Link
                  href="/offers"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-brand-primary shadow-sm transition hover:bg-brand-background"
                >
                  View Offers <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {featuredOffer?.discountCode && (
                  <span className="rounded-full border border-dashed border-white/60 bg-white/15 px-3 py-1.5 text-[11px] font-bold">
                    CODE: {featuredOffer.discountCode}
                  </span>
                )}
              </div>
            </div>
            <div className="animate-pizza-float pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 sm:-bottom-8 sm:-right-4 sm:h-52 sm:w-52">
              <img
                src="/images/pizza.jpg"
                alt="Hot Fresh Pizza"
                className="animate-pizza-spin h-full w-full rounded-full object-cover shadow-2xl ring-4 ring-white/20"
              />
            </div>
          </div>

          <div className="mt-3 flex justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
            <span className="h-1.5 w-1.5 rounded-full bg-brand-muted/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-brand-muted/30" />
          </div>
        </div>

        {/* Category Strip */}
        <section className="px-4 md:px-6">
          <div className="no-scrollbar flex gap-3 overflow-x-auto py-1 md:grid md:grid-cols-5">
            {safeCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="group flex shrink-0 flex-col items-center"
              >
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-brand-border bg-white p-1.5 shadow-sm transition group-hover:border-brand-primary/40 group-hover:shadow-md md:h-20 md:w-20">
                  <SafeImage
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full rounded-xl transition group-hover:scale-105"
                  />
                </div>
                <span className="mt-1.5 text-center text-xs font-semibold text-brand-text">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Active Order Tracking Card */}
        {activeOrder && (
          <section className="px-4 md:px-6">
            <Link
              href={`/orders/${activeOrder.id}`}
              className="block rounded-2xl border border-red-100 bg-gradient-to-r from-[#FFF5F2] to-[#FFEBE6] p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-primary shadow-sm">
                    <Bike className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-brand-text">
                      Your Order is Preparing
                    </h3>
                    <p className="text-xs text-brand-muted">
                      Order #{activeOrder.orderNumber} • Est. 15–20 min
                    </p>
                  </div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-text shadow-sm">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 items-center text-center text-[10px] font-semibold">
                <div className="flex flex-col items-center">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1 text-brand-text">Confirmed</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary text-white">
                    <ChefHat className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1 font-bold text-brand-primary">
                    Preparing
                  </span>
                </div>
                <div className="flex flex-col items-center opacity-45">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-300 text-gray-600">
                    <Bike className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1">Out for Delivery</span>
                </div>
                <div className="flex flex-col items-center opacity-45">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-300 text-gray-600">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1">Delivered</span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Popular Near You */}
        <section className="px-4 md:px-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-lg font-extrabold text-brand-text">
              <Flame className="h-5 w-5 fill-brand-primary text-brand-primary" />
              Popular Near You
            </h2>
            <Link
              href="/menu"
              className="flex items-center gap-1 text-xs font-bold text-brand-primary hover:underline"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-56 animate-pulse rounded-2xl bg-brand-border/50"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {safeProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* Best Sellers */}
        <section className="px-4 md:px-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-lg font-extrabold text-brand-text">
              <Star className="h-5 w-5 fill-brand-accent text-brand-accent" />
              Best Sellers
            </h2>
            <Link
              href="/menu"
              className="flex items-center gap-1 text-xs font-bold text-brand-primary hover:underline"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {safeProducts.slice(2, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </CustomerShell>
  );
}
