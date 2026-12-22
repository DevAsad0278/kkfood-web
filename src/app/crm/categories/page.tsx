"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Upload } from "lucide-react";
import type { CategorySummary } from "@shared/types";
import { CrmShell } from "@/components/CrmShell";

export default function CrmCategoriesPage() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  const { data: categories = [], isLoading } = useQuery<CategorySummary[]>({
    queryKey: ["categories"],
    queryFn: () => fetch("/api/categories").then((r) => r.json()),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, imageUrl }),
      }).then((r) => r.json()),
    onSuccess: () => {
      setName("");
      setImageUrl("");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createMutation.mutate();
  };

  return (
    <CrmShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold">Categories</h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap items-end gap-3 rounded-2xl border border-brand-border bg-white p-4 shadow-sm"
        >
          <div className="flex-1 min-w-[200px]">
            <label className="mb-1 block text-xs font-semibold">
              Category Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Burgers"
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-brand-border px-4 py-2.5 text-sm font-semibold hover:bg-brand-background">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : imageUrl ? "Image Ready" : "Image"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="sr-only"
            />
          </label>

          <button
            type="submit"
            disabled={createMutation.isPending || uploading}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {createMutation.isPending ? "Adding..." : "Add Category"}
          </button>
        </form>

        {isLoading ? (
          <div className="h-24 animate-pulse rounded-2xl bg-brand-border/50" />
        ) : categories.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-white p-8 text-center text-sm text-brand-muted">
            No categories in database yet. Add your first category above.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between rounded-2xl border border-brand-border bg-white p-4 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  {cat.imageUrl && (
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  )}
                  <span className="font-bold">{cat.name}</span>
                </div>
                <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                  {cat.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </CrmShell>
  );
}
