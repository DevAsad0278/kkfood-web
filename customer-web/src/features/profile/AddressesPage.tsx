import { useQuery } from "@tanstack/react-query";
import { MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { customerApi } from "@/services/api";

export function AddressesPage() {
  const { data: profile } = useQuery({
    queryKey: ["customer-profile"],
    queryFn: customerApi.getProfile,
  });

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to="/profile"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-text"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Profile
      </Link>

      <h1 className="text-2xl font-extrabold text-brand-text">
        Saved Addresses
      </h1>

      <div className="space-y-3">
        {profile?.addresses.map((addr) => (
          <div
            key={addr.id}
            className="flex items-start gap-3 rounded-2xl border border-brand-border bg-white p-4 shadow-sm"
          >
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-brand-text">{addr.label}</span>
                {addr.isDefault && (
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-brand-primary">
                    Default
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-brand-muted">
                {addr.street}, {addr.area}, {addr.city}
              </p>
              {addr.instructions && (
                <p className="mt-1 text-xs text-brand-muted">
                  Note: {addr.instructions}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
