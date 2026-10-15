import { Toaster } from "sonner";
import "./globals.css";

export const metadata = {
  title: "DealTracker — Never Overpay Online Again",
  description:
    "Track prices from Amazon, Flipkart & more. Get instant email alerts when prices drop. Start saving money effortlessly — completely free.",
  keywords: "price tracker, deal tracker, amazon price drop, flipkart deals, price alert",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
