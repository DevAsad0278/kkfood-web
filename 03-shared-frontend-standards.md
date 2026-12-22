# FAST FOOD --- Shared Frontend Standards and Handoff

## 1. Application Architecture

FAST FOOD has two web frontend experiences on the same domain:

1.  **Customer ordering web app:** React + TypeScript at `/`
2.  **Restaurant CRM web app:** React + TypeScript at `/crm`

The two experiences share the same backend API and central database.
They should have separate route groups, layouts, navigation and feature
modules. CRM is the source of truth for products, prices, product
images, categories, availability, promotions and order operations.

The customer app is a responsive website/web app, not a React Native
application.

## 2. Shared Design Tokens

``` ts
export const colors = {
  primary: "#D63B27",
  accent: "#F4A340",
  background: "#FFF8F2",
  surface: "#FFFFFF",
  text: "#292421",
  textMuted: "#77716D",
  border: "#EEE7E1",
};
```

Use Inter as the primary typeface. Keep shared naming and semantic
meanings aligned across app and CRM, while adapting layout density to
each experience.

## 3. Shared TypeScript Contracts

Create a shared package or version-controlled API contract definitions
where monorepo sharing is not practical.

Example conceptual types (final fields must match the backend API
contract):

``` ts
export type ProductAvailability = "available" | "unavailable";

export interface ProductSummary {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price: number;
  salePrice?: number | null;
  categoryId: string;
  availability: ProductAvailability;
}

export interface CategorySummary {
  id: string;
  name: string;
  imageUrl?: string;
  isActive: boolean;
  sortOrder?: number;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";
```

These are planning examples, not a substitute for the backend's
finalized schemas. Keep API DTOs distinct from UI-specific view models.

## 4. Data Ownership Rules

  Data                     Managed in CRM                         Displayed in customer web app
  ------------------------ -------------------------------------- -------------------------------
  Product names            Yes                                    Yes
  Product descriptions     Yes                                    Yes
  Product images           Yes                                    Yes
  Prices and sale prices   Yes                                    Yes
  Categories               Yes                                    Yes
  Variants and add-ons     Yes                                    Yes
  Availability             Yes                                    Yes
  Promotions/banners       Yes                                    Yes
  Orders                   Managed/processed                      Created/viewed
  Order status             Updated by authorized staff/workflow   Viewed

Do not put live product data, prices, categories or food images in
frontend constants or static assets. Static assets should be limited to
branding, icons, placeholders and other non-catalog UI resources.

## 5. URL and Routing Rules

``` text
https://your-domain.com/             -> Customer web app
https://your-domain.com/menu         -> Customer menu
https://your-domain.com/cart         -> Customer cart
https://your-domain.com/orders       -> Customer orders

https://your-domain.com/crm          -> CRM dashboard or CRM entry route
https://your-domain.com/crm/login    -> CRM login
https://your-domain.com/crm/orders   -> CRM order management
https://your-domain.com/crm/products -> CRM product management
```

Configure the web server/reverse proxy and SPA fallback so refreshing a
nested customer or CRM route loads the correct frontend. Ensure `/crm/*`
never falls through to the customer Home route. Use a consistent
authentication/session strategy across the same origin, with appropriate
role separation.

## 6. UX Consistency Rules

-   Use consistent button hierarchy and status colors.
-   Keep price formatting consistent and use PKR formatting.
-   Show clear confirmation for order placement and destructive CRM
    actions.
-   Always show disabled/loading states during network mutations.
-   Use clear empty states instead of blank pages.
-   Provide image fallbacks for broken product image URLs.
-   Avoid layout shifts while remote images load.
-   Use accessible labels and sufficient color contrast.
-   Keep customer app and CRM language consistent for order statuses.

## 7. Environment Configuration

Use environment variables for API base URLs and public configuration.
Never commit secrets.

Example variable names:

``` text
VITE_API_BASE_URL=
```

If Next.js is chosen for the CRM, its public API configuration may use a
`NEXT_PUBLIC_` variable. Only public, non-secret values may use
public-prefixed environment variables. Private credentials belong on the
server.

## 8. Dummy Data and Development Mode

Use clearly labeled dummy fixtures or a mock API layer during UI
development. Do not mix dummy data with production data. Keep fixtures
separate from feature components and make it easy to switch to real API
services.

Suggested test data: - Burger, shawarma, pizza, fries, drinks and somsa
categories - Products with different image aspect ratios - Products with
variants and add-ons - Available and unavailable products - New,
preparing, ready, delivered and cancelled orders - Customers with
delivery and pickup orders

Sample prices in prototypes must be visibly treated as demo values until
the restaurant confirms its menu.

## 9. Quality Gates

Before frontend handoff: - TypeScript checks pass. - Lint checks pass. -
No avoidable `any`. - No broken navigation or route refreshes. - `/`
opens the customer web app. - `/crm` opens the CRM. - No hardcoded
production menu data. - No broken image states. - All forms validate. -
All data-driven pages have loading, empty and error states. - Responsive
tests pass. - Accessibility labels and touch targets are checked. - API
contracts are documented and agreed with backend developers.

## 10. Recommended Implementation Order

1.  Establish React + TypeScript frontend projects, fonts, tokens and
    reusable UI primitives.
2.  Configure same-domain routing so customer app opens at `/` and CRM
    opens at `/crm`.
3.  Build CRM shell, authentication layout and role-aware navigation.
4.  Build CRM category and product management with image upload UI.
5.  Build customer app navigation, Home, Menu and Product Details.
6.  Build Cart, Checkout and order confirmation UI.
7.  Build CRM order queue, order detail and kitchen views.
8.  Build customer order history and tracking UI.
9.  Build QR flows, customer profile and remaining CRM modules.
10. Integrate notifications, real-time updates and analytics interfaces.
11. Run responsive, accessibility and end-to-end frontend tests.

## 11. Scope Clarification

Included: - Responsive customer React + TypeScript web app - Responsive
CRM web app available at `/crm` - Design system and reusable
components - TypeScript types and frontend validation - API integration
layer and loading/error states - UI handling for image uploads, QR,
orders and reports - Responsive mobile, tablet and desktop web layouts

Not included in this frontend-only scope: - React Native app - Node.js
backend implementation - Database creation/migrations - Authentication
server and OTP provider setup - Payment gateway integration on server -
Cloud image storage configuration - Push notification server - Real-time
server infrastructure - Actual GPS tracking infrastructure - Production
deployment and hosting
