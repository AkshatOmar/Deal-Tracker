"use client";

import { Zap, ArrowRight } from "lucide-react";

export default function ScrollToFormButton() {
  const handleClick = () => {
    const form = document.getElementById("track-form");
    if (form) {
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      const input = form.querySelector("input");
      if (input) input.focus();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-emerald-600 transition-all duration-200 cursor-pointer"
    >
      <Zap className="w-5 h-5" />
      Get Started — It&apos;s Free
      <ArrowRight className="w-5 h-5" />
    </button>
  );
}
