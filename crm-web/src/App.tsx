import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CrmLayout } from "./components/layout/CrmLayout";
import { CrmLoginPage } from "./features/auth/CrmLoginPage";
import { DashboardPage } from "./features/dashboard/DashboardPage";
import { CrmOrdersPage } from "./features/orders/CrmOrdersPage";
import { CrmOrderDetailPage } from "./features/orders/CrmOrderDetailPage";
import { CrmProductsPage } from "./features/products/CrmProductsPage";
import { CrmProductFormPage } from "./features/products/CrmProductFormPage";
import {
  CrmCategoriesPage,
  CrmKitchenPage,
  CrmPromotionsPage,
  CrmSimpleModulePage,
} from "./features/modules/CrmModulePages";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename="/crm">
        <Routes>
          <Route path="/login" element={<CrmLoginPage />} />
          <Route element={<CrmLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/orders" element={<CrmOrdersPage />} />
            <Route path="/orders/:orderId" element={<CrmOrderDetailPage />} />
            <Route path="/products" element={<CrmProductsPage />} />
            <Route path="/products/new" element={<CrmProductFormPage />} />
            <Route
              path="/products/:productId/edit"
              element={<CrmProductFormPage />}
            />
            <Route path="/categories" element={<CrmCategoriesPage />} />
            <Route
              path="/addons"
              element={
                <CrmSimpleModulePage
                  title="Add-ons & Modifiers"
                  description="Manage extra cheese, dips, meal upgrades, and global modifier groups."
                />
              }
            />
            <Route
              path="/customers"
              element={
                <CrmSimpleModulePage
                  title="Customers"
                  description="View customer profiles, order history, and loyalty segments."
                />
              }
            />
            <Route path="/promotions" element={<CrmPromotionsPage />} />
            <Route
              path="/inventory"
              element={
                <CrmSimpleModulePage
                  title="Inventory"
                  description="Track raw ingredients, stock levels, and low-stock alerts."
                />
              }
            />
            <Route path="/kitchen" element={<CrmKitchenPage />} />
            <Route
              path="/delivery"
              element={
                <CrmSimpleModulePage
                  title="Delivery Dispatch"
                  description="Assign riders and monitor active delivery routes."
                />
              }
            />
            <Route
              path="/qr-management"
              element={
                <CrmSimpleModulePage
                  title="QR Table Management"
                  description="Generate and download dine-in table QR codes."
                />
              }
            />
            <Route
              path="/staff"
              element={
                <CrmSimpleModulePage
                  title="Staff & Roles"
                  description="Manage cashiers, kitchen staff, riders, and branch managers."
                />
              }
            />
            <Route
              path="/payments"
              element={
                <CrmSimpleModulePage
                  title="Payments & Settlements"
                  description="Review cash, card, and online payment transactions."
                />
              }
            />
            <Route
              path="/reports"
              element={
                <CrmSimpleModulePage
                  title="Sales & Analytics Reports"
                  description="Export daily sales, top-selling items, and tax summaries."
                />
              }
            />
            <Route
              path="/settings"
              element={
                <CrmSimpleModulePage
                  title="Restaurant Settings"
                  description="Configure branch hours, delivery fees, and tax rates."
                />
              }
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
