"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";

export default function CrmLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() !== "kkfoodcrm" || password !== "food123") {
      setError("Invalid username or password.");
      return;
    }
    localStorage.setItem(
      "kk_crm_auth",
      JSON.stringify({ username: "kkfoodcrm", role: "manager" })
    );
    router.push("/crm/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-background p-4">
      <div className="w-full max-w-md rounded-2xl border border-brand-border bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <img
            src="/KK Fast Food Pizza Café Logo.png"
            alt="K.K Fast Food"
            className="h-12 w-12 rounded-xl object-contain"
          />
          <div>
            <h1 className="text-xl font-extrabold text-brand-text">
              K.K FAST FOOD CRM
            </h1>
            <p className="text-xs text-brand-muted">
              Restaurant Operations &amp; POS Portal
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="kkfoodcrm"
                className="w-full rounded-xl border border-brand-border py-2.5 pl-9 pr-3 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-brand-border py-2.5 pl-9 pr-3 text-sm focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-brand-primary py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700"
          >
            Sign In to CRM
          </button>
        </form>
      </div>
    </div>
  );
}
