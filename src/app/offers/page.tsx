"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Sparkles, ArrowLeft, Tag } from "lucide-react";
import type { PromotionBanner } from "@shared/types";
import { CustomerShell } from "@/components/CustomerShell";

export default function OffersPage() {
  const { data: promos = [], isLoading } = useQuery<PromotionBanner[]>({
    queryKey: ["promotions"],
    queryFn: () => fetch("/api/promotions").then((r) => r.json()),
  });

  const safePromos = Array.isArray(promos) ? promos : [];

  return (
    <CustomerShell>
      <div className="space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <div>
          <h1 className="text-2xl font-extrabold text-brand-text">
            Special Offers &amp; Deals
          </h1>
          <p className="text-sm text-brand-muted">
            Live promotions managed directly from our restaurant CRM.
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-40 animate-pulse rounded-2xl bg-brand-border/50"
              />
            ))}
          </div>
        ) : safePromos.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
            <p className="font-semibold text-brand-text">
              No active offers right now
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {safePromos.map((promo, idx) => (
              <div
                key={promo.id}
                className={`relative overflow-hidden rounded-2xl p-6 text-white shadow-sm ${
                  idx % 2 === 0
                    ? "bg-gradient-to-r from-[#A81616] via-[#C81E1E] to-[#991B1B]"
                    : "bg-gradient-to-r from-[#F4A340] to-orange-600"
                }`}
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide">
                  <Sparkles className="h-3.5 w-3.5" />
                  {promo.badgeText || "SPECIAL OFFER"}
                </span>
                <h2 className="mt-3 text-xl font-extrabold">{promo.title}</h2>
                <p className="mt-1 text-sm text-white/90">{promo.subtitle}</p>
                {promo.discountCode && (
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-white/60 bg-white/15 px-3 py-1.5 text-xs font-bold tracking-wider">
                    <Tag className="h-3.5 w-3.5" />
                    CODE: {promo.discountCode}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </CustomerShell>
  );
}
