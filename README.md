# Tech Zone — Frontend Application

Modern e-commerce storefront and Admin Dashboard for **Tech Zone Computer Solutions**, built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **React Router v7**.

---

## Tech Stack

- **Framework & Build Tool:** React `^19.2.4`, Vite `^8.0.4`
- **Styling:** Tailwind CSS `^4.2.3` (`@tailwindcss/vite`)
- **Routing:** React Router DOM `^7.14.2`
- **HTTP & State:** Axios `^1.13.6` (with automatic JWT refresh interceptor), React Context API
- **Media & Auth:** Supabase Storage (`@supabase/supabase-js`), Google OAuth (`@react-oauth/google`)
- **Notifications & Icons:** `react-hot-toast`, `react-icons`

---

## Features Overview

### Customer Storefront
- **Home Page (`/`)**: Hero showcase, Featured Products, Categories, Why Choose Tech Zone, Trusted Brands section, Promo Banner, and live Customer Testimonials (4-per-view with arrow navigation and Write Review link).
- **Products Catalog (`/products`)**: Search, category/brand/price-range/availability sidebar filters, mobile filter drawer, Grid/List view toggle, sorting, pagination, and wishlist actions.
- **Product Overview (`/overview/:id`)**: Multi-image gallery, specifications, stock status, quantity selector, Add to Cart, Buy Now (direct checkout), Wishlist & Share buttons, and approved Product Reviews tab.
- **Shopping Cart (`/cart`)**: Select/deselect individual items or Select All, quantity controls, internal scrollable cart table, and live order summary.
- **Checkout (`/checkout`)**: Multi-step checkout (**Shipping Information** with dependent Province → District → City dropdowns and dynamic delivery methods, **Payment Method** with Card/eZ Cash/Bank Transfer/COD, **Order Review**, and **Order Complete** confirmation with email receipt).
- **Customer Reviews (`/reviews`)**: Live store review analytics & filtering, optional **Store Review** or **Product Review** submission (for delivered orders), and management of submitted reviews (Edit/Delete).
- **My Orders (`/my-orders`)**: Order history with status filtering, search, estimated delivery dates, and **Write Review** buttons for items delivered within 3–7 days.
- **Account & Settings (`/settings`)**: Profile info & avatar upload, password change, logout, and account deletion.
- **Header & Footer**: Live Wishlist dropdown, Cart badge, Profile dropdown, Mobile bottom navigation bar, dynamic Contact Info, and Stay Connected newsletter subscription.
- **Real-Time Storefront Sync**: Uses a shared `EventSource` hook (`utils/useRealtimeEvent.js`) connected to `/api/events` so Admin updates to Products, Store Settings, and Review Approvals reflect across open storefront pages immediately without manual refresh.

### Admin Panel (`/admin`)
- **Dashboard (`/admin/dashboard`)**: KPI cards with sparklines, interactive Sales Overview chart, Recent Orders, Top Selling Products, and Stock Alerts.
- **Products (`/admin/products`, `/admin/add-product`, `/admin/edit-product/:id`)**: Inventory table with filters/CSV export and product forms with automatic client-side **Image Standardization (`800×600` `4:3`)** and **WebP Optimization**.
- **Orders (`/admin/orders`)**: Order list with status/payment/date filters, status updates, order details modal, and live notification bell in the top bar.
- **Customers (`/admin/customers`)**: Customer directory with KPI cards, status management (`Active`, `VIP`, `Pending`, `Suspended`), and CSV export.
- **Promotions (`/admin/promotions/coupons`, `/admin/promotions/discounts`)**: Separate list and create/edit pages for **Coupon Codes** (with product/category/brand restrictions) and **Automatic Discounts** (with date range, stacking, already-discounted product, and priority rules).
- **Reviews (`/admin/reviews`)**: Moderation table for both Product and Store reviews with status approval, admin replies, and review analytics modal.
- **Reports (`/admin/reports`)**: Multi-metric Sales/Orders/Customers charts, Sales by Category donut chart, custom date range reports, and separate CSV exports for Recent Sales, Orders, and Customers.
- **Settings (`/admin/settings`)**: Store Information, Logo/Favicon, Store Preferences, Contact Information, Shipping & Payment toggles/details, Order rules, and Notification email configuration.

---

## Project Structure

```text
frontend/
├── public/          # Static assets, favicons, brand/banner images
└── src/
    ├── components/  # Reusable UI components (Header, Footer, ProductCard, checkout/, admin/)
    ├── context/     # AuthProvider, CartContext, WishlistProvider, StoreSettingsContext
    ├── data/        # Static delivery & payment helpers
    ├── layout/      # RootLayout, AuthLayout, AdminLayout
    ├── pages/       # Storefront pages & pages/Admin/ dashboard pages
    ├── routes/      # ProtectedRoute, PublicRoute, AdminRoute
    ├── utils/       # api.js (Axios + refresh interceptor), mediaUpload.js, productImageProcessor.js, price-format.js, useRealtimeEvent.js
    ├── validations/ # Form validation helpers
    ├── App.jsx      # Application route configuration
    └── main.jsx     # App entry point & context providers
```

---

## Getting Started

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in `frontend/`:
```env
VITE_BASE_URL=http://localhost:8000/api
```

### 3. Available Scripts
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## Default Admin Panel Credentials

Sign in at `/login` using the default administrator account to access `/admin/dashboard`:

- **Email:** `admin@gmail.com`
- **Password:** `admin123`
