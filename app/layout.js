import { Fraunces, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata = {
  title: "DealTracker — Buy it when the price drops",
  description:
    "Paste a product link from Amazon, Flipkart and more. DealTracker checks the price every day and emails you when it drops. Free to use.",
  keywords: "price tracker, deal tracker, amazon price drop, flipkart deals, price alert",
  openGraph: {
    title: "DealTracker — Buy it when the price drops",
    description:
      "Paste a product link. We check the price every day and email you when it drops.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
