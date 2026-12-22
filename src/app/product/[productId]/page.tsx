"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Minus, Plus, Clock, Star } from "lucide-react";
import type { ProductSummary } from "@shared/types";
import { formatPKR, getEffectivePrice } from "@shared/utils/format";
import { CustomerShell } from "@/components/CustomerShell";
import { SafeImage } from "@/components/SafeImage";
import { useCartStore } from "@/store/cartStore";

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const { data: product, isLoading } = useQuery<ProductSummary>({
    queryKey: ["product", productId],
    queryFn: () => fetch(`/api/products/${productId}`).then((r) => r.json()),
    enabled: Boolean(productId),
  });

  const [selectedVariantId, setSelectedVariantId] = useState("");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariantId(product.variants[0].id);
    }
  }, [product]);

  if (isLoading) {
    return (
      <CustomerShell>
        <div className="h-96 animate-pulse rounded-2xl bg-brand-border/50" />
      </CustomerShell>
    );
  }

  if (!product) {
    return (
      <CustomerShell>
        <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
          <p className="text-lg font-bold">Product not found</p>
          <button
            type="button"
            onClick={() => router.push("/menu")}
            className="mt-4 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white"
          >
            Back to Menu
          </button>
        </div>
      </CustomerShell>
    );
  }

  const basePrice = getEffectivePrice(product.price, product.salePrice);
  const selectedVariant = product.variants?.find(
    (v) => v.id === selectedVariantId
  );
  const variantDelta = selectedVariant?.priceDelta || 0;
  const selectedAddons = (product.addons || []).filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalUnitPrice = basePrice + variantDelta + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      unitPrice: basePrice + variantDelta,
      quantity,
      variantName: selectedVariant?.name,
      addons: selectedAddons.map((a) => ({ name: a.name, price: a.price })),
      notes: notes.trim() || undefined,
    });
    router.push("/cart");
  };

  return (
    <CustomerShell>
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="grid gap-8 rounded-2xl border border-brand-border bg-white p-4 shadow-sm md:grid-cols-2 md:p-6">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-brand-background">
            <SafeImage
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full"
            />
          </div>

          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-2xl font-extrabold text-brand-text">
                  {product.name}
                </h1>
                {product.rating && (
                  <span className="flex items-center gap-1 rounded-full bg-brand-background px-2.5 py-1 text-xs font-semibold text-brand-accent">
                    <Star className="h-3.5 w-3.5 fill-brand-accent" />
                    {product.rating.toFixed(1)}
                  </span>
                )}
              </div>

              {product.description && (
                <p className="text-sm leading-relaxed text-brand-muted">
                  {product.description}
                </p>
              )}

              <div className="flex items-center gap-4">
                <span className="text-2xl font-extrabold text-brand-primary">
                  {formatPKR(basePrice + variantDelta)}
                </span>
                {product.prepTimeMinutes && (
                  <span className="flex items-center gap-1 text-xs text-brand-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {product.prepTimeMinutes} mins
                  </span>
                )}
              </div>

              {product.variants && product.variants.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-brand-text">
                    Choose Size / Option
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                          selectedVariantId === variant.id
                            ? "border-brand-primary bg-red-50 font-semibold text-brand-primary"
                            : "border-brand-border bg-white text-brand-text hover:bg-brand-background"
                        }`}
                      >
                        <div>{variant.name}</div>
                        {variant.priceDelta > 0 && (
                          <div className="text-xs text-brand-muted">
                            +{formatPKR(variant.priceDelta)}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.addons && product.addons.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-brand-text">Add-ons</h3>
                  <div className="space-y-2">
                    {product.addons.map((addon) => (
                      <label
                        key={addon.id}
                        className="flex cursor-pointer items-center justify-between rounded-xl border border-brand-border px-3 py-2.5 text-sm hover:bg-brand-background"
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={selectedAddonIds.includes(addon.id)}
                            onChange={() => toggleAddon(addon.id)}
                            className="h-4 w-4 rounded accent-brand-primary"
                          />
                          <span>{addon.name}</span>
                        </div>
                        <span className="font-semibold text-brand-muted">
                          +{formatPKR(addon.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="item-notes"
                  className="text-sm font-bold text-brand-text"
                >
                  Special Instructions (Optional)
                </label>
                <textarea
                  id="item-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. No mayo, extra crispy..."
                  className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-brand-border pt-4">
              <div className="flex items-center rounded-xl border border-brand-border bg-brand-background">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 text-brand-text hover:text-brand-primary"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 text-brand-text hover:text-brand-primary"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={product.availability === "unavailable"}
                onClick={handleAddToCart}
                className="flex-1 rounded-xl bg-brand-primary py-3.5 text-center text-sm font-bold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-50"
              >
                Add to Cart — {formatPKR(totalUnitPrice * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </CustomerShell>
  );
}
