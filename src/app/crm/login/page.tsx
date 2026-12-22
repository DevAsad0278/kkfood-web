"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CrmLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("manager@fastfood.pk");
  const [password, setPassword] = useState("••••••••");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/crm/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-background p-4">
      <div className="w-full max-w-md rounded-2xl border border-brand-border bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary font-extrabold text-white">
            FF
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-brand-text">
              FAST FOOD CRM
            </h1>
            <p className="text-xs text-brand-muted">
              Restaurant Operations Portal
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold">
              Staff Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-brand-border p-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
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
