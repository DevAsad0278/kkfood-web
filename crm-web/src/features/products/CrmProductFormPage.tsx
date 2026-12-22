import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function CrmProductFormPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/products");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Products
      </Link>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
      >
        <h1 className="text-xl font-extrabold">
          {isEdit ? "Edit Product" : "New Product"}
        </h1>

        <div>
          <label className="mb-1 block text-sm font-semibold">
            Product Name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Zinger Crunch Deluxe"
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
              placeholder="850"
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Sale Price (PKR, Optional)
            </label>
            <input
              type="number"
              placeholder="720"
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">
            Description
          </label>
          <textarea
            rows={3}
            className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white hover:bg-red-700"
        >
          {isEdit ? "Save Changes" : "Create Product"}
        </button>
      </form>
    </div>
  );
}
