"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { deleteProduct } from "@/app/actions";
import PriceChart from "./PriceChart";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Loader2,
  Package,
  Trash2,
} from "lucide-react";

function formatPrice(price, currency) {
  const value = Number(price);
  if (!Number.isFinite(value)) return String(price ?? "");
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch {
    return `${currency || ""} ${value.toLocaleString("en-IN")}`.trim();
  }
}

function storeName(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ProductCard({ product }) {
  const [showChart, setShowChart] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const store = storeName(product.url);
  const lastChecked = formatDate(product.updated_at || product.created_at);

  const handleDelete = async () => {
    if (!confirm("Remove this product from tracking?")) return;

    setDeleting(true);
    try {
      const result = await deleteProduct(product.id);
      if (result?.error) {
        toast.error(result.error);
        setDeleting(false);
      } else {
        toast.success("Product removed.");
      }
    } catch {
      toast.error("Could not remove this product. Please try again.");
      setDeleting(false);
    }
  };

  return (
    <Card className="border bg-white shadow-none ring-0">
      <CardHeader className="pb-3">
        <div className="flex gap-4">
          {product.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image_url}
              alt={product.name}
              className="h-20 w-20 shrink-0 rounded-md border object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border bg-muted">
              <Package className="h-7 w-7 text-muted-foreground" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="mb-1.5 line-clamp-2 font-medium">{product.name}</h3>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-2xl font-bold text-primary">
                {formatPrice(product.current_price, product.currency)}
              </span>
              {store && <Badge variant="secondary">{store}</Badge>}
            </div>
            {lastChecked && (
              <p className="mt-1 text-sm text-muted-foreground">
                Last checked {lastChecked}
              </p>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowChart(!showChart)}
            aria-expanded={showChart}
          >
            {showChart ? <ChevronUp /> : <ChevronDown />}
            {showChart ? "Hide price history" : "Price history"}
          </Button>

          <Button variant="outline" size="sm" asChild>
            <Link href={product.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              View product
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={deleting}
            className="text-destructive hover:bg-red-50 hover:text-destructive"
          >
            {deleting ? <Loader2 className="animate-spin" /> : <Trash2 />}
            {deleting ? "Removing…" : "Remove"}
          </Button>
        </div>
      </CardContent>

      {showChart && (
        <CardFooter className="bg-white pt-0">
          <PriceChart productId={product.id} currency={product.currency} />
        </CardFooter>
      )}
    </Card>
  );
}
