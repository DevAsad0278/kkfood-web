import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import type { ProductSummary } from "@shared/types";
import { formatPKR, getEffectivePrice } from "@shared/utils/format";
import { SafeImage } from "../common/SafeImage";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  product: ProductSummary;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [liked, setLiked] = useState(false);
  const effectivePrice = getEffectivePrice(product.price, product.salePrice);
  const isUnavailable = product.availability === "unavailable";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isUnavailable) return;
    addItem({
      productId: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      unitPrice: effectivePrice,
      quantity: 1,
      variantName: product.variants?.[0]?.name,
    });
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col justify-between rounded-2xl border border-brand-border bg-white p-3 shadow-sm transition hover:shadow-md"
    >
      <div>
        {/* Top Row: Available Badge + Heart */}
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
              isUnavailable
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {isUnavailable ? "Unavailable" : "Available"}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setLiked((v) => !v);
            }}
            aria-label="Favorite"
            className="text-brand-text/70 hover:text-brand-primary"
          >
            <Heart
              className={`h-4 w-4 ${
                liked ? "fill-brand-primary text-brand-primary" : ""
              }`}
            />
          </button>
        </div>

        {/* Product Image */}
        <div className="my-2 aspect-[4/3] w-full overflow-hidden rounded-xl bg-brand-background/50">
          <SafeImage
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full transition duration-300 group-hover:scale-105"
          />
        </div>

        {/* Title & Description */}
        <h3 className="line-clamp-1 text-sm font-bold text-brand-text">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-brand-muted">
            {product.description}
          </p>
        )}
      </div>

      {/* Price & + Add Pill */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-sm font-extrabold text-brand-primary">
          {formatPKR(effectivePrice)}
        </span>

        <button
          type="button"
          disabled={isUnavailable}
          onClick={handleQuickAdd}
          className="rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          + Add
        </button>
      </div>
    </Link>
  );
}
