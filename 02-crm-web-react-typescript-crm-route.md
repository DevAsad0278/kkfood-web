# FAST FOOD --- CRM Web Frontend Breakdown

## 1. Project Overview

Build the FAST FOOD restaurant management CRM frontend using **React +
TypeScript**. The CRM is a web application that opens at `/crm` on the
same domain as the customer ordering web app.

-   Customer web app: `https://your-domain.com/`
-   CRM web app: `https://your-domain.com/crm`

The customer app and CRM are separate frontend experiences but use the
same backend API and central database.

This document covers frontend only. The CRM is the operational control
panel for products, original product images, prices, categories,
promotions, orders, customers, QR codes, staff and reports.

## 2. Technology

-   React + TypeScript
-   Next.js App Router **or** React + Vite, depending on the agreed
    hosting architecture
-   Tailwind CSS
-   TanStack Query for API/server state
-   React Hook Form + Zod
-   Zustand only for shared client-side UI state where needed
-   Accessible component system (e.g. shadcn/ui or equivalent)
-   Recharts for dashboard visualizations
-   Lucide React icons
-   Socket.IO client or equivalent for live order updates
-   Table utility such as TanStack Table for complex data grids

**Routing requirement:** CRM must resolve under `/crm` on the same
domain. If Next.js is selected for CRM, configure its base path/reverse
proxy appropriately. If using a Vite React SPA, configure the router
basename and hosting rewrite rules for `/crm`. Avoid maintaining two
competing routing configurations.

Use maintained compatible versions and record exact dependencies in
`package.json`.

## 3. Suggested Folder Structure

``` text
crm-web/
├── public/
├── src/
│   ├── app/
│   ├── routes/
│   │   ├── auth/
│   │   └── dashboard/
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── ui/
│   │   ├── data-table/
│   │   ├── charts/
│   │   └── feedback/
│   ├── features/
│   │   ├── dashboard/
│   │   ├── orders/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── addons/
│   │   ├── customers/
│   │   ├── promotions/
│   │   ├── inventory/
│   │   ├── kitchen/
│   │   ├── delivery/
│   │   ├── qr-management/
│   │   ├── staff/
│   │   ├── payments/
│   │   ├── reports/
│   │   └── settings/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   ├── validation/
│   └── styles/
└── package.json
```

## 4. CRM Design System

Use the same FAST FOOD identity as the customer app: - Primary red:
`#D63B27` - Food orange: `#F4A340` - Warm background: `#FFF8F2` - Main
text: `#292421` - White surfaces and subtle neutral borders

CRM should feel more operational and data-focused than the customer
app: - Light background - Clear sidebar and page headers - Compact but
readable tables - Strong status labels - Consistent form layouts -
Charts with legends and accessible labels - Avoid excessive gradients,
decoration and oversized cards

Use Inter as the primary font. Use consistent spacing, radius, shadows
and responsive breakpoints.

## 5. Main Application Layout and Routes

### URL structure

-   `/crm/login`
-   `/crm/dashboard`
-   `/crm/orders`
-   `/crm/orders/:orderId`
-   `/crm/products`
-   `/crm/products/new`
-   `/crm/products/:productId/edit`
-   `/crm/categories`
-   `/crm/addons`
-   `/crm/customers`
-   `/crm/promotions`
-   `/crm/inventory`
-   `/crm/kitchen`
-   `/crm/delivery`
-   `/crm/qr-management`
-   `/crm/staff`
-   `/crm/payments`
-   `/crm/reports`
-   `/crm/settings`

### Desktop

-   Collapsible left sidebar
-   Top header with page title/breadcrumbs
-   Branch selector if multi-branch is enabled
-   Search or quick actions where useful
-   Notification menu
-   Staff profile and logout
-   Main content area

### Tablet

-   Collapsible sidebar or drawer
-   Responsive tables
-   Two-column forms where space allows

### Mobile web

-   Drawer navigation
-   Single-column forms
-   Horizontally scrollable tables only when necessary
-   Prioritize order queue and essential operational tasks

## 6. CRM Modules and Screens

### 6.1 Login and Access

-   Staff login
-   Forgot password if supported
-   Session expiry handling
-   Unauthorized/forbidden screen
-   Role-aware navigation and action visibility

Frontend visibility is not security: backend must enforce all
permissions.

### 6.2 Dashboard

KPI cards: - Today's sales - Total orders - Pending orders - Completed
orders - Cancelled orders - Average order value - Customer count

Charts and sections: - Sales over time - Orders by status - Best-selling
products - Category performance - Recent orders - Payment summary

Date filters: - Today - Yesterday - Last 7 days - Last 30 days - Custom
range

All metrics must be sourced from backend report endpoints. Show loading,
no-data and error states.

### 6.3 Order Management

Views: - All orders - New - Confirmed - Preparing - Ready - Out for
delivery - Completed - Cancelled

Order list columns: - Order ID - Date/time - Customer - Fulfilment
type - Items - Total - Payment method/status - Order status - Assigned
staff - Actions

Order detail drawer/page: - Customer contact and address - Ordered
products and historical prices - Variants and add-ons - Special
instructions - Subtotal, discounts, delivery fee and total - Payment
information - Status history - Internal notes if supported - Print
receipt - Valid status actions - Assign delivery staff

Use live updates where available, with safe refetch fallback. Confirm
before destructive or irreversible actions.

### 6.4 Product Management

Product list: - Search - Category filter - Availability filter -
Featured filter - Sort and pagination - Product image thumbnail - Name,
category, price and status - Edit, view and archive/delete actions

Create/edit product form: - Product name - Category - Description - Main
image and optional gallery - Regular price - Sale price (optional) -
Size/variant configuration - Add-on groups - Preparation time if used -
Featured flag - Availability - Save/cancel

Image upload UI: - Drag-and-drop and file picker - Preview before
upload - Accepted image formats and size validation - Upload progress -
Replace/remove image - Failed upload retry - Show stored image preview

Images and product data must be saved through backend APIs/storage. Do
not embed product images into frontend source code.

### 6.5 Category Management

-   Category table/grid
-   Create/edit category
-   Upload category image
-   Sort order
-   Active/inactive status
-   Delete/archive with dependency warning

### 6.6 Add-on and Variant Management

-   Create add-on groups
-   Required/optional group setting
-   Minimum/maximum selections
-   Add-on label and price
-   Product assignment
-   Product size/variant labels and prices
-   Validation preview

Examples may include extra cheese, sauces, meal size and drink options.
Actual configuration is managed by authorized staff in CRM.

### 6.7 Promotions and Coupons

-   Promotion list
-   Create/edit promotion
-   Banner image upload
-   Start/end dates
-   Coupon code
-   Discount type/value
-   Eligibility and usage limits if supported
-   Active/inactive status
-   Preview how the promotion may appear in the customer web app

### 6.8 Customer Management

-   Customer list
-   Search by name/phone
-   Customer detail
-   Contact information
-   Saved addresses where permitted
-   Order history
-   Total order count and spend (backend-provided)
-   Customer notes if supported

Respect privacy and role permissions. Do not expose sensitive customer
data to unauthorized roles.

### 6.9 Kitchen Display

-   Live incoming order queue
-   Order number and elapsed time
-   Items and modifiers
-   Accept/start/ready actions according to permitted workflow
-   Sound/visual alert preferences
-   Large-screen kitchen mode
-   Clear completed/served queue

### 6.10 Delivery Management

-   Orders awaiting assignment
-   Delivery staff list
-   Assign/reassign staff
-   Delivery status
-   Contact and address details as permitted
-   Delivery completion confirmation

Live map tracking is not included unless a location tracking service and
backend support are added.

### 6.11 Inventory

-   Ingredient/item list
-   Current stock
-   Unit
-   Stock in/out adjustment
-   Low-stock indicator
-   Movement history
-   Search and filters

Automatic ingredient deduction requires backend-defined product
recipes/BOM and stock rules. The frontend should only expose these
workflows when those backend capabilities exist.

### 6.12 QR Management

-   Generate restaurant/table/takeaway QR
-   Select branch and table context if relevant
-   QR preview
-   Download/print QR
-   Active/inactive state
-   Scan statistics if supplied by backend
-   Regenerate/revoke QR

QR identity and validity must be verified by backend.

### 6.13 Staff and Roles

-   Staff list
-   Add/edit staff
-   Role assignment
-   Permission display
-   Active/inactive status
-   Password reset flow if supported

Suggested roles: - Super Admin - Restaurant Manager - Order Manager -
Kitchen Staff - Cashier - Delivery Staff

### 6.14 Payments

-   Payment list
-   Order reference
-   Payment method
-   Amount
-   Payment status
-   Date/time
-   Transaction reference where available
-   Filters and export if supported

Do not display payment provider secrets or sensitive credentials.

### 6.15 Reports

-   Sales reports
-   Order reports
-   Product reports
-   Category reports
-   Payment reports
-   Customer reports
-   Cancellation reports

Include date range, branch filter if applicable, clear totals and export
action only if backend supports export.

### 6.16 Settings

-   Restaurant profile
-   Logo and branding
-   Contact information
-   Branch settings
-   Opening hours
-   Delivery/pickup settings
-   Delivery fee configuration (if permission allows)
-   Tax/service charge display
-   Notification preferences
-   Account settings

Only expose settings that backend supports and the logged-in role is
authorized to change.

## 7. Reusable CRM Components

-   `DashboardLayout`
-   `Sidebar`
-   `Topbar`
-   `PageHeader`
-   `Breadcrumbs`
-   `StatCard`
-   `ChartCard`
-   `DataTable`
-   `TableToolbar`
-   `FilterBar`
-   `StatusBadge`
-   `ConfirmDialog`
-   `FormField`
-   `ImageUploader`
-   `ImagePreview`
-   `PriceInput`
-   `DateRangePicker`
-   `OrderDetailPanel`
-   `OrderStatusTimeline`
-   `EmptyState`
-   `ErrorState`
-   `LoadingSkeleton`
-   `ToastProvider`
-   `PermissionGate`

Use typed props and consistent form validation.

## 8. Frontend Data and Permissions

-   TanStack Query for API state, caching and invalidation.
-   React Hook Form + Zod for forms.
-   Use typed API request/response DTOs.
-   Keep shared UI state minimal.
-   Invalidate relevant queries after create/update/delete/status
    actions.
-   Show optimistic updates only where rollback behavior is implemented.
-   Hide navigation/actions the current role cannot use, while relying
    on backend authorization for actual enforcement.
-   Never hardcode live orders, product prices or uploaded images.

## 9. API Integration Contracts

Possible frontend integration points:

``` http
GET    /api/admin/dashboard
GET    /api/admin/orders
GET    /api/admin/orders/:id
PUT    /api/admin/orders/:id/status
PUT    /api/admin/orders/:id/assignment

GET    /api/admin/products
POST   /api/admin/products
PUT    /api/admin/products/:id
DELETE /api/admin/products/:id
POST   /api/admin/upload

GET    /api/admin/categories
POST   /api/admin/categories
PUT    /api/admin/categories/:id

GET    /api/admin/customers
GET    /api/admin/customers/:id
GET    /api/admin/reports
GET    /api/admin/staff
GET    /api/admin/qr-codes
POST   /api/admin/qr-codes
```

Confirm actual paths, payloads, pagination, filters and response schemas
with backend developers before implementation.

## 10. Responsive Requirements

-   Desktop: 1280 px and above
-   Laptop: 1024--1279 px
-   Tablet: 768--1023 px
-   Mobile web: 320--767 px

Requirements: - Sidebar collapses into a drawer on smaller screens. -
Forms become single-column on narrow widths. - Tables provide responsive
alternatives, not just clipped content. - Charts resize and retain
readable labels. - Dialogs become full-screen sheets on small devices
where appropriate. - Buttons and inputs remain touch-friendly. - Avoid
horizontal page overflow.

## 11. UI States

Every module should support: - Loading skeleton - Empty state - API
error and retry - Form validation errors - Save success/failure
feedback - Permission denied - Not-found state - Confirmation before
destructive actions - Upload progress and failed-upload retry

## 12. Testing Checklist

-   `/crm` base route and direct nested route refresh
-   Login and session expiry
-   Role-aware menus and actions
-   Product create/edit/archive
-   Image upload, preview and failure handling
-   Category and add-on forms
-   Order filters and status changes
-   Real-time order queue
-   Staff assignment
-   QR generation and download
-   Dashboard date filters
-   Reports and pagination
-   Responsive layouts at all breakpoints
-   Keyboard navigation and accessibility
-   Slow network and API error handling

## 13. Definition of Done

A CRM screen is complete when it: - Follows the FAST FOOD design
system - Uses TypeScript with no avoidable `any` - Works on desktop,
tablet and mobile web - Loads correctly under `/crm` - Uses agreed
backend API contracts - Enforces frontend role-aware visibility -
Includes loading, empty, error and success states - Validates forms and
image uploads - Has been tested with realistic dummy data and backend
integration
