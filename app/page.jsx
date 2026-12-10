import {
  ArrowRight,
  Bell,
  CalendarCheck,
  ChartLine,
  Headphones,
  Lock,
  Tag,
  TrendingDown,
} from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import { getProducts } from "./actions";
import AddProductForm from "@/components/AddProductForm";
import AuthButton from "@/components/AuthButton";
import ProductCard from "@/components/ProductCard";

const STEPS = [
  {
    title: "Paste the product link",
    description:
      "Copy a product URL from Amazon, Flipkart, Myntra, Nykaa or another store and paste it above.",
  },
  {
    title: "We check the price daily",
    description:
      "DealTracker reads the price once a day and records every change in the product's history.",
  },
  {
    title: "Get an email when it drops",
    description:
      "If a daily check finds a lower price, we email you the old price, the new price and the saving.",
  },
];

const BENEFITS = [
  {
    icon: CalendarCheck,
    title: "Daily price checks",
    description: "No need to keep opening the product page yourself.",
  },
  {
    icon: Bell,
    title: "Email alert on a drop",
    description: "The email shows the old price, new price and how much you save.",
  },
  {
    icon: ChartLine,
    title: "Price-history chart",
    description: "See whether today's price is actually low, or just looks like a sale.",
  },
  {
    icon: Lock,
    title: "Your list stays private",
    description: "Tracked products are tied to your Google sign-in and visible only to you.",
  },
];

const FAQS = [
  {
    question: "Which sites work?",
    answer:
      "Amazon, Flipkart, Myntra, Nykaa and most other online stores. Paste the product page link — if we can read the price, we can track it.",
  },
  {
    question: "How often is the price checked?",
    answer:
      "Once a day. When a daily check finds the price has dropped, you get an email with the old and new price.",
  },
  {
    question: "Is it free?",
    answer: "Yes. Tracking products and receiving price-drop emails is free, with no credit card required.",
  },
  {
    question: "Why do I need to sign in?",
    answer:
      "So your tracked products are saved to your account and we know which email address to send price-drop alerts to.",
  },
];

function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Tag className="h-4 w-4" />
      </span>
      <span className="font-heading text-xl font-semibold">DealTracker</span>
    </span>
  );
}

function ExampleCard() {
  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-muted">
            <Headphones className="h-5 w-5 text-muted-foreground" />
          </span>
          <div>
            <p className="font-medium">Wireless headphones</p>
            <p className="text-sm text-muted-foreground">amazon.in</p>
          </div>
        </div>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          Example
        </span>
      </div>

      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-bold text-primary">₹3,749</span>
        <span className="text-muted-foreground line-through">₹4,999</span>
      </p>

      <svg
        viewBox="0 0 320 120"
        className="mt-4 w-full"
        role="img"
        aria-label="Example price history falling from ₹4,999 to ₹3,749"
      >
        <line x1="8" y1="18" x2="312" y2="18" stroke="#e7e0d4" strokeDasharray="3 3" />
        <line x1="8" y1="62" x2="312" y2="62" stroke="#e7e0d4" strokeDasharray="3 3" />
        <line x1="8" y1="102" x2="312" y2="102" stroke="#e7e0d4" strokeDasharray="3 3" />
        <polyline
          points="12,24 72,30 132,44 192,58 252,84 308,96"
          fill="none"
          stroke="#166534"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="12" cy="24" r="3.5" fill="#166534" />
        <circle cx="132" cy="44" r="3.5" fill="#166534" />
        <circle cx="308" cy="96" r="4" fill="#d97706" />
        <text x="12" y="116" fontSize="11" fill="#5f6b62">2 Dec</text>
        <text x="140" y="116" fontSize="11" fill="#5f6b62">6 Dec</text>
        <text x="276" y="116" fontSize="11" fill="#5f6b62">10 Dec</text>
      </svg>

      <p className="mt-4 flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground">
        <TrendingDown className="h-4 w-4 shrink-0" />
        Price dropped by ₹1,250 — email alert sent
      </p>
    </div>
  );
}

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const products = user ? await getProducts() : [];

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Wordmark />
          <AuthButton user={user} />
        </div>
      </header>

      {user ? (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h1 className="font-heading text-3xl font-semibold sm:text-4xl">
            Your tracked products
          </h1>
          <p className="mt-2 text-muted-foreground">
            {products.length === 0
              ? "Paste a product link to start tracking its price."
              : `Checking ${products.length} ${products.length === 1 ? "product" : "products"} daily. We will email you when a price drops.`}
          </p>

          <div className="mt-6 max-w-2xl">
            <AddProductForm user={user} />
          </div>

          {products.length > 0 ? (
            <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border-2 border-dashed bg-white px-6 py-14 text-center">
              <TrendingDown className="mx-auto mb-4 h-8 w-8 text-primary" />
              <h2 className="font-heading text-xl font-semibold">
                No products tracked yet
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
                Paste any product link above. We will check its price every
                day and email you when it drops.
              </p>
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
            <div>
              <h1 className="font-heading text-4xl leading-tight font-semibold sm:text-5xl">
                Buy it when the price drops, not before.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Paste a product link and DealTracker checks the price every
                day. When it falls, you get an email — so you never pay more
                than you had to.
              </p>
              <div className="mt-8">
                <AddProductForm user={user} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Free · No credit card · Amazon, Flipkart, Myntra, Nykaa and more
              </p>
            </div>
            <ExampleCard />
          </section>

          <section className="border-y bg-white">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <h2 className="font-heading text-3xl font-semibold">
                How it works
              </h2>
              <ol className="mt-8 grid gap-8 md:grid-cols-3">
                {STEPS.map((step, index) => (
                  <li key={step.title}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 font-semibold">{step.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-heading text-3xl font-semibold">
              What you get
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {BENEFITS.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t bg-white">
            <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
              <h2 className="font-heading text-3xl font-semibold">
                Common questions
              </h2>
              <div className="mt-6 divide-y">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="cursor-pointer list-none font-medium marker:hidden">
                      {faq.question}
                    </summary>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>

              <a
                href="#track-form"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
              >
                Track a product
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>
        </>
      )}

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <Wordmark />
          <p>Made by Akshat · Prices checked daily, email on every drop.</p>
        </div>
      </footer>
    </main>
  );
}
