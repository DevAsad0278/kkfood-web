"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Upload } from "lucide-react";
import type { CategorySummary, ProductSummary } from "@shared/types";
import { CrmShell } from "@/components/CrmShell";

export default function CrmEditProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: product, isLoading } = useQuery<ProductSummary>({
    queryKey: ["product", productId],
    queryFn: () => fetch(`/api/products/${productId}`).then((r) => r.json()),
    enabled: Boolean(productId),
  });

  const { data: categories = [] } = useQuery<CategorySummary[]>({
    queryKey: ["categories"],
    queryFn: () => fetch("/api/categories").then((r) => r.json()),
  });

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) {
      setName(product.name || "");
      setPrice(product.price ? String(product.price) : "");
      setSalePrice(product.salePrice ? String(product.salePrice) : "");
      setCategoryId(product.categoryId || "");
      setDescription(product.description || "");
      setImageUrl(product.imageUrl || "");
    }
  }, [product]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.url) setImageUrl(data.url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch(`/api/products/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: Number(price),
          salePrice: salePrice ? Number(salePrice) : null,
          categoryId,
          description,
          imageUrl,
        }),
      });
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      router.push("/crm/products");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <CrmShell>
        <div className="h-64 animate-pulse rounded-2xl bg-brand-border/50" />
      </CrmShell>
    );
  }

  return (
    <CrmShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          href="/crm/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Link>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
        >
          <h1 className="text-xl font-extrabold">Edit Product</h1>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Product Image (Cloudinary)
            </label>
            <div className="flex items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-brand-border px-4 py-2.5 text-sm font-semibold hover:bg-brand-background">
                <Upload className="h-4 w-4" />
                {uploading ? "Uploading..." : "Change Image"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="h-12 w-12 rounded-lg object-cover"
                />
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Product Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Price (PKR)
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold">
                Sale Price (PKR, Optional)
              </label>
              <input
                type="number"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            >
              {(Array.isArray(categories) ? categories : []).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving || uploading}
            className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </CrmShell>
  );
}
