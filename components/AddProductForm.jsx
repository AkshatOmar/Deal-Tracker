"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Link2, Loader2 } from "lucide-react";
import { AuthModal } from "./AuthModal";
import { addProduct } from "@/app/actions";
import { toast } from "sonner";

export default function AddProductForm({ user }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("url", url);

      const result = await addProduct(formData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(result.message || "Product tracked successfully!");
        setUrl("");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setUrl(text.trim());
    } catch {
      toast.error("Clipboard access was blocked. Paste the link manually.");
    }
  };

  return (
    <>
      <form
        id="track-form"
        onSubmit={handleSubmit}
        className="w-full scroll-mt-24"
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Link2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste a product link (Amazon, Flipkart, etc.)"
              aria-label="Product URL"
              className="h-12 bg-white pr-16 pl-9 text-base"
              required
              disabled={loading}
            />
            <button
              type="button"
              onClick={handlePaste}
              disabled={loading}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md px-2 py-1 text-sm font-medium text-primary hover:bg-secondary disabled:opacity-50"
            >
              Paste
            </button>
          </div>
          <Button
            type="submit"
            disabled={loading}
            size="lg"
            className="h-12 px-7 text-base"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Fetching price…
              </>
            ) : (
              "Track Price"
            )}
          </Button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
          {loading
            ? "Reading the product page — this can take a few seconds."
            : "We read the current price, then check it again every day."}
        </p>
      </form>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
}
