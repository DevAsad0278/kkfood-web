# FAST FOOD --- Customer Web App Frontend Breakdown

## 1. Project Overview

Build the customer-facing FAST FOOD ordering experience as a responsive
**React + TypeScript web application**. This is a website/web app, not a
React Native mobile application.

The customer ordering experience and restaurant CRM must be available
under the same domain:

-   Customer web app: `https://your-domain.com/`
-   CRM web app: `https://your-domain.com/crm`

The customer-facing app follows the supplied reference design: warm red
header, white content surfaces, rounded search bar, promotional banners,
food categories, food photography, product cards and a mobile-friendly
bottom navigation pattern.

This document covers frontend only. Products, prices, product images,
categories, availability, promotions and order information must come
from backend APIs and CRM-managed data. Do not hardcode production menu
data or product image URLs.

## 2. Technology

-   React + TypeScript
-   Vite recommended for the customer web app
-   React Router for client-side routing
-   Tailwind CSS for responsive styling
-   TanStack Query for API/server state and caching
-   Zustand for lightweight client state (cart/session/UI where
    appropriate)
-   React Hook Form + Zod for forms and validation
-   Lucide React for icons
-   Socket.IO client or equivalent for real-time order updates
-   Browser camera APIs or a maintained QR scanner library for QR
    scanning
-   PWA support can be added if installability/offline shell is required

Use compatible, maintained package versions and document exact versions
in `package.json`.

## 3. URL and Application Structure

Both frontends use the same domain/origin:

``` text
https://your-domain.com/        -> Customer ordering web app
https://your-domain.com/crm     -> Restaurant CRM web app
```

Recommended frontend project structure:

``` text
fast-food/
├── customer-web/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── buttons/
│   │   │   ├── inputs/
│   │   │   ├── cards/
│   │   │   ├── feedback/
│   │   │   └── layout/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── home/
│   │   │   ├── categories/
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── orders/
│   │   │   ├── tracking/
│   │   │   ├── qr-menu/
│   │   │   ├── profile/
│   │   │   └── notifications/
│   │   ├── navigation/
│   │   ├── services/
│   │   ├── store/
│   │   ├── hooks/
│   │   ├── theme/
│   │   ├── types/
│   │   ├── utils/
│   │   └── validation/
│   └── package.json
│
├── crm-web/
│   └── ...
│
└── shared/
    ├── types/
    ├── validation/
    └── constants/
```

If the project is maintained as a single React application, use route
groups and a shared shell, but keep customer and CRM feature modules
separate. The `/crm` route must load the CRM application shell, not the
customer home page.

## 4. Design System

### Brand direction

-   Primary red: `#D63B27`
-   Food orange: `#F4A340`
-   Warm background: `#FFF8F2`
-   Main text: `#292421`
-   Secondary text: `#77716D`
-   Surface: `#FFFFFF`
-   Border: `#EEE7E1`

### Typography

Use **Inter** as the primary font. Suggested weights: 400, 500, 600,
700.

  Element               Suggested size
  ------------------- ----------------
  Screen/page title          24--30 px
  Section heading            18--22 px
  Product title              15--17 px
  Body                       14--16 px
  Caption                    12--13 px
  Button                     14--16 px
  Price emphasis             18--22 px

Use a consistent spacing scale (4, 8, 12, 16, 20, 24, 32), radius scale
and elevation/shadow tokens.

## 5. Responsive Navigation

### Customer web routes

-   `/` --- Home
-   `/menu` --- All categories/products
-   `/category/:categoryId` --- Category listing
-   `/product/:productId` --- Product detail
-   `/cart` --- Shopping cart
-   `/checkout` --- Checkout
-   `/order-confirmation/:orderId` --- Confirmation
-   `/orders` --- Customer order history
-   `/orders/:orderId` --- Order detail/tracking
-   `/profile` --- Customer profile
-   `/addresses` --- Saved addresses
-   `/login` and `/verify-otp` --- Authentication
-   `/qr/:code` --- QR/table menu entry
-   `/notifications` --- Notifications

Use a desktop header/navigation on larger screens and a compact mobile
header with bottom navigation on small screens. Suggested mobile tabs:

1.  Home
2.  Menu
3.  Cart
4.  Orders
5.  Profile

Show an active state in brand red and a cart quantity badge where
useful. Do not use a fixed bottom bar that covers page content; reserve
safe bottom padding.

## 6. Screen-by-Screen Breakdown

### 6.1 Home

Reference-inspired layout: - Delivery address/location row -
Notification action - Greeting - Search field - CRM-managed promotional
banner carousel - Horizontal category shortcuts - Popular Near You /
Best Sellers - Recommended products - Offers and combos - Active order
status card when an order exists

All sections should be API-driven and hide gracefully when no data is
returned. Add skeleton loading, refresh, empty and error states.

### 6.2 Authentication

Screens: - Phone number entry - OTP verification - Optional
email/password flow if enabled - Guest checkout entry if enabled

Requirements: - Country code and phone validation - OTP resend countdown
and rate-limit feedback - Loading, invalid-code and network-error
states - Secure session handling using appropriate secure cookie/token
strategy - Logout and expired-session handling

### 6.3 Menu and Categories

-   Category list/grid with CRM-uploaded category images
-   Category selection and product listing
-   Search and filters
-   Sort options only when supported by backend
-   Product availability indicator
-   Pagination or infinite loading for long menus

### 6.4 Product Details

-   Main product image gallery (if multiple images are supplied)
-   Product name, description and price
-   Size/variant selection
-   Required and optional add-ons
-   Quantity selector
-   Dynamic total calculation
-   Availability and preparation information
-   Add to Cart action

Customization options and prices must be driven by product API data.
Validate required selections before adding to cart.

### 6.5 Cart

-   Cart line items
-   Selected variants and add-ons
-   Quantity controls
-   Remove item
-   Coupon entry and applied coupon feedback
-   Subtotal, discount, delivery fee and final total
-   Continue shopping and checkout actions

Revalidate prices, availability and fees with the backend before order
placement. Do not trust client-calculated totals as final.

### 6.6 Checkout

-   Customer contact details
-   Saved/new delivery address
-   Delivery instructions
-   Fulfilment type: delivery, pickup or dine-in if enabled
-   Table context for table QR orders
-   Available payment methods returned by backend
-   Order summary
-   Place order confirmation

Handle address validation, unavailable items, changed prices, failed
payment and duplicate-submit prevention.

### 6.7 Order Confirmation

-   Order number
-   Confirmation message
-   Order summary
-   Estimated time if supplied by backend
-   View order / return Home actions

### 6.8 Orders

Tabs or filters: - Active - Past

Order card: - Order number/date - Items summary - Total - Current
status - View details - Reorder (if enabled)

### 6.9 Order Details and Tracking

Display backend status timeline: - Placed - Confirmed - Preparing -
Ready - Out for delivery - Delivered - Cancelled

Only show valid transitions/statuses returned by backend. Refresh via
real-time events where available, with polling/refetch fallback. Do not
imply GPS live tracking unless a location service is actually
integrated.

### 6.10 QR Menu / Table Ordering

-   Camera permission explanation
-   QR scanner screen
-   Invalid/expired QR state
-   Resolve restaurant, branch, table or campaign context
-   Open menu with table context retained
-   Show table number before checkout
-   Allow manual code entry as an accessibility fallback if supported

QR code payload should be validated by backend. Never trust arbitrary QR
text as an authenticated table identity.

### 6.11 Profile

-   Customer name and phone
-   Edit profile
-   Saved addresses
-   Order history shortcut
-   Notification preferences
-   Help/contact information
-   About FAST FOOD
-   Logout

### 6.12 Notifications

-   Notification list
-   Read/unread state
-   Deep link to relevant order or promotion
-   Empty and permission-denied states

## 7. Reusable Components

Build reusable components with typed props:

-   `AppHeader`
-   `DesktopHeader`
-   `MobileBottomNavigation`
-   `SearchBar`
-   `AddressSelector`
-   `PromoCarousel`
-   `CategoryTile`
-   `ProductCard`
-   `ProductImage`
-   `PriceText`
-   `QuantityStepper`
-   `AddToCartButton`
-   `CartItem`
-   `OrderStatusBadge`
-   `OrderTimeline`
-   `AddressCard`
-   `PaymentMethodCard`
-   `PrimaryButton`
-   `SecondaryButton`
-   `PageContainer`
-   `LoadingSkeleton`
-   `EmptyState`
-   `ErrorState`
-   `ConfirmDialog`

Avoid duplicating product card, price and order status UI across pages.

## 8. Responsive and Accessibility Requirements

-   Test widths around 320, 360, 375, 390, 414, 430, 768, 1024, 1280 and
    1440 px.
-   Use CSS Grid/Flexbox and responsive breakpoints; avoid fixed
    viewport assumptions.
-   Mobile: one or two product columns depending on available width.
-   Tablet: two or three product columns.
-   Desktop: three or four product columns where content allows.
-   Keep images at stable aspect ratios and use `object-fit`
    intentionally.
-   Support keyboard navigation and visible focus states.
-   Use semantic HTML and accessible labels.
-   Ensure buttons and inputs have touch-friendly dimensions.
-   Support browser zoom and larger text without clipping.
-   Avoid horizontal page overflow.
-   Add appropriate page titles and metadata.
-   Handle browser back/forward navigation.

## 9. Frontend State and Data Rules

Separate: - Server state: products, categories, promotions, customer
profile, orders, settings - Client state: cart draft, selected filters,
temporary UI state - Auth state: session and permissions

Use TanStack Query for server fetching, caching, invalidation and
retries. Use Zustand only for client state that genuinely needs shared
access.

Important rules: - CRM is the source of truth for products, prices,
images, categories and availability. - Never hardcode live product data
or image URLs. - Preserve an order's historical item/price snapshot from
the order response. - Revalidate cart before checkout. - Prevent
duplicate order submission. - Handle stale product data and unavailable
products. - Do not store secrets in localStorage. Prefer secure,
HttpOnly cookies where supported by the auth architecture.

## 10. API Integration Contracts

Frontend should be prepared for endpoints such as:

``` http
GET    /api/categories
GET    /api/products
GET    /api/products/:id
GET    /api/promotions
POST   /api/auth/login
POST   /api/auth/verify-otp
GET    /api/profile
PUT    /api/profile
GET    /api/addresses
POST   /api/addresses
POST   /api/orders
GET    /api/orders/my-orders
GET    /api/orders/:id
POST   /api/qr/resolve
```

Confirm exact request/response schemas with backend developers. Create
typed DTOs and map API DTOs to UI models where needed. Never invent
undocumented response fields.

## 11. Loading, Empty, Error and Offline States

Every data-driven page must include: - Initial skeleton/loading -
Refresh or retry where appropriate - Empty state with a useful next
action - Network/API error state - Image loading placeholder and
failed-image fallback - Offline/connection feedback - Disabled button
states during submission

## 12. PWA Consideration

The customer website may be configured as a Progressive Web App if
installability is desired: - Web app manifest - App icons - Install
prompt where supported - Service worker for static app shell caching -
Clear offline state for ordering actions

Do not cache sensitive customer data or assume an order can be placed
offline. PWA support is an optional enhancement, not a requirement for
the core responsive web app.

## 13. Testing Checklist

-   Customer routes and browser back/forward
-   Login, OTP and session expiry
-   Product/category data from CRM
-   Correct image loading and fallback
-   Variant/add-on validation
-   Cart calculations and server revalidation
-   Checkout duplicate-submit protection
-   Order status refresh and real-time updates
-   QR scanning and invalid QR handling
-   Responsive widths and orientation changes
-   Keyboard navigation and accessibility
-   Slow network and offline behavior
-   Direct navigation/refresh on nested routes

## 14. Definition of Done

A page is complete when it: - Matches the approved FAST FOOD design
system - Uses TypeScript with no avoidable `any` - Works on supported
mobile, tablet and desktop widths - Connects to the agreed API
contract - Includes loading, empty, error and success states - Supports
keyboard and touch interaction - Has been tested in current major
browsers and on real mobile browsers
