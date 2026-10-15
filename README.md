# 🎯 DealTracker

> **Never overpay online again.**
> Track prices from any e-commerce site and get instant email alerts when they drop.

🔗 **Live Demo:** [https://dealtrackerr.vercel.app/](https://dealtrackerr.vercel.app/)

---

## What is DealTracker?

DealTracker is a full-stack price tracking web app that monitors product prices across major e-commerce platforms like **Amazon**, **Flipkart**, **Myntra**, **Nykaa**, and 50+ more sites. Paste a product URL, and DealTracker takes care of the rest — it checks prices every day and sends you an email the moment the price drops.

No manual checking. No missed deals. Just savings.

---

## Features

- **🔍 Universal Price Scraping** — Paste any product URL. DealTracker uses [Firecrawl](https://firecrawl.dev) to intelligently extract the product name, current price, currency, and image — even from JavaScript-heavy pages.
- **📈 Price History Charts** — View a full timeline of price changes for every tracked product using interactive Recharts line graphs.
- **🔔 Instant Email Alerts** — Powered by [Resend](https://resend.com). The moment a price drop is detected, an email is sent to you with the old price, new price, savings amount, and a direct link to the product.
- **🔐 Google OAuth Authentication** — Secure, one-click sign-in via Google using Supabase Auth. All tracked products are private to each user.
- **🗃️ Persistent Storage** — Products and their full price history are stored in [Supabase](https://supabase.com) (Postgres). Data survives across sessions.
- **⏱️ Automated Daily Checks** — A cron job hits the `/api/cron/check-prices` endpoint every day to re-scrape every tracked product, update prices, log history, and dispatch alerts.
- **➕ Add & Remove Products** — Add a product by URL with one click. Remove it just as easily. Duplicate URLs for the same user auto-update instead of creating a new entry.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | JavaScript (React 19) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| Database & Auth | [Supabase](https://supabase.com/) (Postgres + Row Level Security) |
| Web Scraping | [Firecrawl](https://firecrawl.dev/) (AI-powered extraction) |
| Email | [Resend](https://resend.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Deployment | [Vercel](https://vercel.com/) |

---

## How It Works

```
User pastes URL
      │
      ▼
Firecrawl scrapes the page
(extracts name, price, image, currency)
      │
      ▼
Product + price saved to Supabase
      │
      ▼
Daily cron job re-scrapes all products
      │
      ├── Price unchanged? → Skip
      │
      └── Price changed?
            ├── Log to price_history table
            └── Price dropped?
                  └── Send email alert via Resend
```

---

## Project Structure

```
deal-tracker/
├── app/
│   ├── page.jsx              # Landing page & product dashboard
│   ├── layout.js             # Root layout + metadata
│   ├── globals.css           # Global styles
│   ├── actions.js            # Server Actions (add, delete, get products, price history)
│   └── api/
│       └── cron/
│           └── check-prices/
│               └── route.js  # POST endpoint for the daily price-check cron job
├── components/
│   ├── AddProductform.jsx    # URL input + submit form
│   ├── AuthButton.jsx        # Sign In / Sign Out button
│   ├── AuthModal.js          # Google OAuth modal dialog
│   ├── ProductCard.jsx       # Individual product card with price + actions
│   ├── PriceChart.jsx        # Recharts line chart for price history
│   ├── ScrollToFormButton.jsx# CTA button that scrolls to the input form
│   └── ui/                   # shadcn/ui components (Button, Card, Badge, etc.)
├── lib/
│   ├── firecrawl.js          # Firecrawl scraping logic
│   ├── email.js              # Resend email alert templates
│   └── utils.js              # Utility helpers
└── utils/
    └── supabase/             # Supabase client (server + browser)
```

---

## Database Schema

### `products` table
| Column | Type | Description |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | References the authenticated user |
| `url` | text | Product URL (unique per user) |
| `name` | text | Product name |
| `current_price` | numeric | Latest scraped price |
| `currency` | text | Currency code (e.g. INR, USD) |
| `image_url` | text | Product image URL |
| `created_at` | timestamptz | When tracking started |
| `updated_at` | timestamptz | Last price check timestamp |

### `price_history` table
| Column | Type | Description |
|---|---|---|
| `id` | uuid | Primary key |
| `product_id` | uuid | References `products.id` |
| `price` | numeric | Price at time of check |
| `currency` | text | Currency code |
| `checked_at` | timestamptz | Timestamp of the check |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [Firecrawl](https://firecrawl.dev) API key
- A [Resend](https://resend.com) account + verified domain

### 1. Clone the repository

```bash
git clone https://github.com/AkshatOmar/Deal-Tracker.git
cd deal-tracker
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Firecrawl
FIRECRAWL_API_KEY=your_firecrawl_api_key

# Resend (email)
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=alerts@yourdomain.com

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Cron job security
CRON_SECRET=your_random_secret_string
```

### 3. Set up Supabase

Run the following SQL in your Supabase SQL editor to create the required tables:

```sql
-- Products table
create table products (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  url text not null,
  name text,
  current_price numeric,
  currency text default 'USD',
  image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, url)
);

-- Price history table
create table price_history (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references products(id) on delete cascade,
  price numeric not null,
  currency text default 'USD',
  checked_at timestamptz default now()
);

-- Enable Row Level Security
alter table products enable row level security;
alter table price_history enable row level security;

-- RLS Policies
create policy "Users can manage their own products"
  on products for all using (auth.uid() = user_id);

create policy "Users can view their own price history"
  on price_history for select
  using (product_id in (select id from products where user_id = auth.uid()));
```

Enable **Google OAuth** in your Supabase project under **Authentication → Providers**.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Trigger the cron job manually

```bash
curl -X POST http://localhost:3000/api/cron/check-prices \
  -H "Authorization: Bearer your_cron_secret"
```

---

## Deployment

The app is deployed on **Vercel**. To deploy your own instance:

1. Push your code to GitHub
2. Import the repo on [Vercel](https://vercel.com/new)
3. Add all environment variables in the Vercel dashboard
4. Set up a daily cron job (via [Vercel Cron](https://vercel.com/docs/cron-jobs), [EasyCron](https://www.easycron.com), or similar) to `POST /api/cron/check-prices` with your `CRON_SECRET` in the `Authorization: Bearer` header

---

## License

MIT © [Akshat](https://github.com/AkshatOmar)
