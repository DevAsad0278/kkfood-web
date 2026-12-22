import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CustomerLayout } from "./components/layout/CustomerLayout";
import { HomePage } from "./features/home/HomePage";
import { MenuPage } from "./features/menu/MenuPage";
import { ProductDetailPage } from "./features/products/ProductDetailPage";
import { CartPage } from "./features/cart/CartPage";
import { CheckoutPage } from "./features/checkout/CheckoutPage";
import { OrdersPage } from "./features/orders/OrdersPage";
import { OrderDetailPage } from "./features/orders/OrderDetailPage";
import { OrderConfirmationPage } from "./features/orders/OrderConfirmationPage";
import { ProfilePage } from "./features/profile/ProfilePage";
import { AddressesPage } from "./features/profile/AddressesPage";
import { LoginPage } from "./features/auth/LoginPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/category/:categoryId" element={<MenuPage />} />
            <Route path="/product/:productId" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route
              path="/order-confirmation/:orderId"
              element={<OrderConfirmationPage />}
            />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/:orderId" element={<OrderDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/addresses" element={<AddressesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/verify-otp" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
