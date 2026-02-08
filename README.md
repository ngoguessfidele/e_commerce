# E-Commerce Store

A full-featured e-commerce application built with Next.js 16, MongoDB, Stripe, and Cloudinary.

## Features

- **Product Catalog** — Browse, search, and filter products by category, price range
- **User Authentication** — Register, login with NextAuth.js (role-based: customer/admin)
- **Shopping Cart** — Client-side cart with Zustand, persistent across sessions
- **Checkout** — Stripe-powered payment processing
- **User Dashboard** — Order history, profile management, saved addresses
- **Admin Panel** — Full dashboard with sales stats, product/category/order/customer management
- **Image Uploads** — Cloudinary integration for product images
- **Responsive** — Mobile-first design with Tailwind CSS

## Tech Stack

- **Next.js 16** (App Router, Server Components)
- **React 19**
- **MongoDB** + Mongoose
- **NextAuth v5** (JWT, Credentials Provider)
- **Stripe** (Payment Intents)
- **Cloudinary** (Image Upload/Storage)
- **Zustand** (Client State)
- **Tailwind CSS v4**
- **TypeScript**

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Stripe account
- Cloudinary account

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required variables:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Random secret for NextAuth (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your app URL (e.g., `http://localhost:3000`) |
| `STRIPE_SECRET_KEY` | Stripe secret key (sk_test_...) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (pk_test_...) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (whsec_...) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

### 3. Seed the Database

```bash
npx tsx scripts/seed.ts
```

This creates:
- **Admin account**: admin@example.com / admin123
- **Customer account**: customer@example.com / customer123
- 6 categories and 12 sample products

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Stripe Webhooks (Local)

For local development, use Stripe CLI to forward webhooks:

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET` in `.env.local`.

## Project Structure

```
app/
├── page.tsx                    # Home page
├── auth/                       # Login, Register
├── products/                   # Product listing & detail
├── cart/                       # Shopping cart
├── checkout/                   # Stripe checkout
├── dashboard/                  # User dashboard (orders, profile, addresses)
├── admin/                      # Admin panel
│   ├── page.tsx                # Dashboard stats
│   ├── products/               # Product CRUD
│   ├── orders/                 # Order management
│   ├── categories/             # Category management
│   └── customers/              # Customer list
├── api/                        # API routes
│   ├── auth/                   # NextAuth
│   ├── products/               # Products API
│   ├── categories/             # Categories API
│   ├── cart/                   # Cart API
│   ├── orders/                 # Orders API
│   ├── checkout/               # Payment intent
│   ├── webhook/                # Stripe webhook
│   ├── upload/                 # Image upload
│   ├── user/                   # Profile & addresses
│   └── admin/                  # Admin stats & customers
components/                     # Shared UI components
lib/
├── db.ts                       # MongoDB connection
├── auth.ts                     # NextAuth config
├── stripe.ts                   # Stripe instance
├── cloudinary.ts               # Cloudinary helpers
├── email.ts                    # Email service
├── utils.ts                    # Utility functions
├── models/                     # Mongoose models
└── store/                      # Zustand stores
```

## Admin Access

Navigate to `/admin` after logging in with an admin account. The admin panel includes:

- **Dashboard** — Revenue, order count, product count, customer count, monthly sales
- **Products** — Add, edit, delete products with image upload
- **Orders** — View all orders, update status (pending → processing → shipped → delivered)
- **Categories** — Create and manage product categories
- **Customers** — View all registered customers

## License

MIT
