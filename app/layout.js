import { Toaster } from "sonner";
import "./globals.css";

export const metadata = {
  title: "Deal Tracker ",
  description: "A simple app to track your deals",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>{children}
        <Toaster richColors />
      </body>
    </html>
  );
}
