import { createClient } from "@/utils/supabase/server";
import { getProducts } from "./actions";
import AddProductForm from "@/components/AddProductform";
import ProductCard from "@/components/ProductCard";
import ScrollToFormButton from "@/components/ScrollToFormButton";
import {
  TrendingDown,
  Shield,
  Bell,
  Zap,
  Package,
  BarChart2,
} from "lucide-react";
import AuthButton from "@/components/AuthButton";
import Image from "next/image";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const products = user ? await getProducts() : [];

  const FEATURES = [
    {
      icon: Zap,
      title: "Lightning Fast Scraping",
      description:
        "DealTracker extracts prices in seconds, handling JavaScript-heavy and dynamic e-commerce pages with ease.",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Shield,
      title: "Always Reliable",
      description:
        "Works across all major e-commerce sites including Amazon and Flipkart, with built-in anti-bot protection.",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      icon: Bell,
      title: "Smart Price Alerts",
      description:
        "Get notified instantly via email when prices drop below your target. Never miss a deal again.",
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
    },
  ];

  const STEPS = [
    {
      icon: Package,
      title: "Paste a Product URL",
      description:
        "Copy any product link from Amazon, Flipkart, or any major e-commerce site.",
    },
    {
      icon: BarChart2,
      title: "We Track the Price",
      description:
        "Our engine monitors the price automatically every day and logs every change.",
    },
    {
      icon: Bell,
      title: "Get Alerted on Drops",
      description:
        "Receive an instant email notification the moment the price falls.",
    },
  ];

  const STATS = [
    { value: "50+", label: "Sites Supported" },
    { value: "24/7", label: "Monitoring" },
    { value: "Real-time", label: "Price Updates" },
    { value: "Free", label: "To Use" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *, body { font-family: 'Inter', sans-serif; }

        .hero-bg {
          background:
            radial-gradient(ellipse 80% 50% at 50% -5%, rgba(59,130,246,0.12) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 85% 40%, rgba(16,185,129,0.08) 0%, transparent 55%),
            #f8fafc;
        }

        .feature-card {
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .feature-card:hover {
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
          transform: translateY(-3px);
        }
      `}</style>

      <main className="min-h-screen hero-bg">

        {/* ── Header ── */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
            <Image
              src="/deal-tracker-logo.png"
              alt="DealTracker Logo"
              width={600}
              height={200}
              className="h-9 w-auto"
              priority
            />
            <AuthButton user={user} />
          </div>
        </header>

        {/* ── Hero ── */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">

            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Made with ❤️ by Akshat · Free to use
            </span>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight mb-6">
              Never Overpay{" "}
              <span className="text-blue-600">Online</span>{" "}
              <span className="block">Again.</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
              Track prices on Amazon, Flipkart &amp; more. Get instant email alerts
              the moment your product drops in price — completely free.
            </p>

            {/* CTA Form */}
            <div className="w-full max-w-2xl mx-auto">
              <AddProductForm user={user} />
              <p className="text-sm text-gray-400 mt-3">
                Works with Amazon, Flipkart, Myntra, Nykaa &amp; more ·{" "}
                <span className="text-emerald-600 font-medium">No credit card required</span>
              </p>
            </div>
          </div>
        </section>

        {/* ── Stats Bar ── */}
        <section className="py-6 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center text-white">
                <div className="text-2xl sm:text-3xl font-black mb-0.5">{value}</div>
                <div className="text-blue-200 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features & How It Works (guests / no products) ── */}
        {products.length === 0 && (
          <>
            {/* Features */}
            <section className="py-24 px-4">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                  <span className="inline-block bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-100">
                    Why DealTracker?
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
                    Built to save you{" "}
                    <span className="text-blue-600">real money</span>
                  </h2>
                  <p className="text-gray-500 max-w-xl mx-auto text-lg">
                    Simple, powerful, and always watching prices so you don&apos;t have to.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {FEATURES.map(({ icon: Icon, title, description, iconBg, iconColor }) => (
                    <div
                      key={title}
                      className="feature-card bg-white rounded-2xl border border-gray-100 p-8 shadow-sm"
                    >
                      <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center mb-5`}>
                        <Icon className={`w-6 h-6 ${iconColor}`} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                      <p className="text-gray-500 leading-relaxed text-sm">{description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="py-24 px-4 bg-gray-50 border-y border-gray-100">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14">
                  <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-emerald-100">
                    How it works
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
                    Start saving in{" "}
                    <span className="text-blue-600">3 easy steps</span>
                  </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                  {STEPS.map(({ icon: Icon, title, description }, i) => (
                    <div key={title} className="relative flex flex-col items-center text-center">
                      {/* Connector line */}
                      {i < STEPS.length - 1 && (
                        <div className="hidden md:block absolute top-10 left-[60%] w-full h-px bg-gray-200 pointer-events-none" />
                      )}
                      <div className="relative z-10 w-20 h-20 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center mb-5">
                        <Icon className="w-8 h-8 text-blue-600" />
                        <span className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{description}</p>
                    </div>
                  ))}
                </div>

                {/* Functional CTA */}
                <div className="mt-14 text-center">
                  <ScrollToFormButton />
                </div>
              </div>
            </section>
          </>
        )}

        {/* ── Tracked Products Grid ── */}
        {user && products.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 pt-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-gray-900">Your Tracked Products</h2>
                <p className="text-gray-500 mt-1">
                  Monitoring {products.length}{" "}
                  {products.length === 1 ? "product" : "products"} for you
                </p>
              </div>
              <span className="hidden sm:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold border border-emerald-100">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Live Tracking
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 items-start">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ── Empty State ── */}
        {user && products.length === 0 && (
          <section className="max-w-2xl mx-auto px-4 pb-24 text-center">
            <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-14">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-5">
                <TrendingDown className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products tracked yet</h3>
              <p className="text-gray-500 mb-1">
                Paste any product URL above to start tracking its price!
              </p>
              <p className="text-sm text-gray-400">Works with Amazon, Flipkart, and 50+ more sites.</p>
            </div>
          </section>
        )}

        {/* ── Footer ── */}
        <footer className="border-t border-gray-100 bg-white py-8 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-400">
            <Image
              src="/deal-tracker-logo.png"
              alt="DealTracker"
              width={120}
              height={40}
              className="h-7 w-auto opacity-60"
            />
            <p>Made with ❤️ by Akshat · Save smarter, shop better.</p>
          </div>
        </footer>

      </main>
    </>
  );
}