import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Home,
  LayoutGrid,
  ShoppingCart,
  FileText,
  User,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export function CustomerLayout() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const totalCount = useCartStore((s) => s.getTotalCount());

  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/menu", label: "Menu", icon: LayoutGrid },
    { to: "/cart", label: "Cart", icon: ShoppingCart, badge: totalCount },
    { to: "/orders", label: "Orders", icon: FileText },
    { to: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-brand-background pb-24 md:pb-10">
      {/* Compact Red Top Bar for Inner Pages (and Desktop Nav) */}
      {!isHome && (
        <header className="sticky top-0 z-30 bg-gradient-to-r from-[#C81E1E] to-[#D63B27] text-white shadow-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl" role="img" aria-label="burger">
                🍔
              </span>
              <span className="text-lg font-extrabold italic tracking-tight">
                <span className="text-white">FAST</span>{" "}
                <span className="text-[#FACC15]">FOOD</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive =
                  item.to === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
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
              to="/cart"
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

      {/* Main Content */}
      <main
        className={
          isHome ? "mx-auto max-w-6xl" : "mx-auto max-w-6xl px-4 py-5 md:px-6"
        }
      >
        <Outlet />
      </main>

      {/* Bottom Navigation (Mobile & Tablet) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-border bg-white/95 backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-5 px-2 py-1.5">
          {navItems.map((item) => {
            const isActive =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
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
