"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  FolderTree,
  ChefHat,
  Tag,
  QrCode,
  Receipt,
  Wallet,
  Users,
  Menu,
  X,
  LogOut,
  Bell,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/crm/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/crm/orders", label: "Orders", icon: ClipboardList },
  { href: "/crm/pos", label: "Manual POS", icon: Receipt },
  { href: "/crm/kitchen", label: "Kitchen Display", icon: ChefHat },
  { href: "/crm/products", label: "Products", icon: UtensilsCrossed },
  { href: "/crm/categories", label: "Categories", icon: FolderTree },
  { href: "/crm/promotions", label: "Promotions", icon: Tag },
  { href: "/crm/expenses", label: "Daily Expenses", icon: Wallet },
  { href: "/crm/staff", label: "Staff & Salaries", icon: Users },
  { href: "/crm/qr-management", label: "QR Tables", icon: QrCode },
];

export function CrmShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("kk_crm_auth")) {
      router.replace("/crm/login");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen bg-brand-background text-brand-text">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-brand-border bg-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-brand-border px-4">
          <Link href="/crm/dashboard" className="flex items-center gap-2.5">
            <img
              src="/KK Fast Food Pizza Café Logo.png"
              alt="K.K Fast Food"
              className="h-8 w-8 rounded-lg object-contain"
            />
            <div>
              <span className="text-sm font-extrabold tracking-tight text-brand-text">
                FAST FOOD
              </span>
              <span className="ml-1.5 rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-brand-primary">
                CRM
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-brand-muted lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-text hover:bg-brand-background"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-brand-border p-3">
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("kk_crm_auth");
              router.push("/crm/login");
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-brand-border bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-brand-text hover:bg-brand-background lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-bold text-brand-text">
              K.K Fast Food &amp; Restaurant
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl border border-brand-border p-2 text-brand-muted hover:bg-brand-background"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-primary" />
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-brand-border px-3 py-1.5">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                M
              </div>
              <span className="hidden text-xs font-semibold sm:inline">
                Manager
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
