"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  ShoppingCart,
  FileText,
  User,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const totalCount = useCartStore((s) => s.getTotalCount());

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/menu", label: "Menu", icon: LayoutGrid },
    { href: "/cart", label: "Cart", icon: ShoppingCart, badge: totalCount },
    { href: "/orders", label: "Orders", icon: FileText },
    { href: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-brand-background pb-24 md:pb-10">
      {!isHome && (
        <header className="sticky top-0 z-30 bg-gradient-to-r from-[#C81E1E] to-[#D63B27] text-white shadow-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/KK Fast Food Pizza Café Logo.png"
                alt="K.K Fast Food"
                className="h-8 w-8 rounded-full bg-white object-contain p-0.5 shadow-sm"
              />
              <span className="text-lg font-extrabold italic tracking-tight">
                <span className="text-white">K.K</span>{" "}
                <span className="text-[#FACC15]">FAST FOOD</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-white text-brand-primary"
                        : "text-white/90 hover:bg-white/15"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="ml-0.5 rounded-full bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-bold text-brand-text">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/cart"
              aria-label="Cart"
              className="relative rounded-full p-1.5 hover:bg-white/10 md:hidden"
            >
              <ShoppingCart className="h-5 w-5 text-white" />
              {totalCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-brand-primary">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>
        </header>
      )}

      <main
        className={
          isHome ? "mx-auto max-w-6xl" : "mx-auto max-w-6xl px-4 py-5 md:px-6"
        }
      >
        {children}
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-border bg-white/95 backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-5 px-2 py-1.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-col items-center justify-center rounded-2xl py-1.5 text-[11px] font-semibold transition ${
                  isActive
                    ? "bg-red-50 text-brand-primary"
                    : "text-brand-muted hover:text-brand-text"
                }`}
              >
                <div className="relative">
                  <item.icon className="h-5 w-5" />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-primary px-1 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="mt-0.5">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
