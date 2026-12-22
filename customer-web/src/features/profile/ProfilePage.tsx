import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, LogIn, ChevronRight } from "lucide-react";
import { customerApi } from "@/services/api";

export function ProfilePage() {
  const { data: profile } = useQuery({
    queryKey: ["customer-profile"],
    queryFn: customerApi.getProfile,
  });

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold text-brand-text">My Profile</h1>

      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-xl font-extrabold text-white">
            {profile?.name?.charAt(0) || "A"}
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-text">
              {profile?.name || "Guest User"}
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-brand-muted">
              <Phone className="h-3.5 w-3.5" /> {profile?.phone}
            </p>
            {profile?.email && (
              <p className="flex items-center gap-1.5 text-sm text-brand-muted">
                <Mail className="h-3.5 w-3.5" /> {profile.email}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="divide-y divide-brand-border rounded-2xl border border-brand-border bg-white shadow-sm">
        <Link
          to="/addresses"
          className="flex items-center justify-between p-4 hover:bg-brand-background"
        >
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-brand-primary" />
            <span className="font-semibold text-brand-text">
              Saved Addresses
            </span>
          </div>
          <ChevronRight className="h-5 w-5 text-brand-muted" />
        </Link>
        <Link
          to="/login"
          className="flex items-center justify-between p-4 hover:bg-brand-background"
        >
          <div className="flex items-center gap-3">
            <LogIn className="h-5 w-5 text-brand-primary" />
            <span className="font-semibold text-brand-text">
              Switch Account / Login
            </span>
          </div>
          <ChevronRight className="h-5 w-5 text-brand-muted" />
        </Link>
      </div>
    </div>
  );
}
