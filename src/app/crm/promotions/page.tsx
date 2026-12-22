"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import type { PromotionBanner } from "@shared/types";
import { CrmShell } from "@/components/CrmShell";

export default function CrmPromotionsPage() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [discountCode, setDiscountCode] = useState("");

  const { data: promos = [], isLoading } = useQuery<PromotionBanner[]>({
    queryKey: ["promotions"],
    queryFn: () => fetch("/api/promotions").then((r) => r.json()),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      fetch("/api/promotions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, subtitle, discountCode }),
      }).then((r) => r.json()),
    onSuccess: () => {
      setTitle("");
      setSubtitle("");
      setDiscountCode("");
      queryClient.invalidateQueries({ queryKey: ["promotions"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subtitle.trim()) return;
    createMutation.mutate();
  };

  return (
    <CrmShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold">Promotions &amp; Banners</h1>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-2xl border border-brand-border bg-white p-4 shadow-sm sm:grid-cols-4"
        >
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Promo Title"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            type="text"
            required
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Subtitle / Details"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            type="text"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            placeholder="Code (e.g. FAST20)"
            className="rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {createMutation.isPending ? "Adding..." : "Add Promo"}
          </button>
        </form>

        {isLoading ? (
          <div className="h-24 animate-pulse rounded-2xl bg-brand-border/50" />
        ) : promos.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-8 text-center text-sm text-brand-muted">
            No promotions in database yet.
          </div>
        ) : (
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
        )}
      </div>
    </CrmShell>
  );
}
