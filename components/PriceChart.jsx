"use client";

import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Loader2 } from "lucide-react";
import { getPriceHistory } from "@/app/actions";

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

export default function PriceChart({ productId, currency }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const history = await getPriceHistory(productId);

      setData(
        history.map((item) => ({
          date: new Date(item.checked_at).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          }),
          price: parseFloat(item.price),
        }))
      );
      setLoading(false);
    }

    loadData();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex w-full items-center justify-center py-8 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading price history…
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <p className="w-full py-8 text-center text-muted-foreground">
        No price history yet. The first daily check will start the chart.
      </p>
    );
  }

  if (data.length === 1) {
    return (
      <p className="w-full py-8 text-center text-muted-foreground">
        Tracking started at {formatPrice(data[0].price, currency)} on{" "}
        {data[0].date}. The chart will appear after the next daily check.
      </p>
    );
  }

  return (
    <div className="w-full">
      <h4 className="mb-4 text-sm font-semibold">Price history</h4>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e0d4" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#5f6b62" />
          <YAxis
            domain={["auto", "auto"]}
            tick={{ fontSize: 12 }}
            stroke="#5f6b62"
            tickFormatter={(value) => formatPrice(value, currency)}
            width={72}
          />
          <Tooltip
            formatter={(value) => [formatPrice(value, currency), "Price"]}
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e7e0d4",
              borderRadius: "6px",
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#166534"
            strokeWidth={2}
            dot={{ fill: "#166534", r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
