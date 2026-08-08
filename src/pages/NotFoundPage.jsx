import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="w-24 h-24 rounded-3xl bg-orange-100 text-[#FF6B35] flex items-center justify-center font-bold text-4xl mx-auto shadow-inner">
        🍔
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 font-display">
          404 — Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
          The dish or page you're searching for seems to have been eaten! Let's get you back to the menu.
        </p>
      </div>
      <div className="flex items-center justify-center gap-3">
        <Link
          to="/"
          className="px-6 py-3 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/restaurants"
          className="px-6 py-3 rounded-2xl bg-white border border-gray-200 hover:border-[#FF6B35] text-gray-800 font-bold text-xs shadow-sm transition-all flex items-center gap-2"
        >
          <ShoppingBag size={14} />
          <span>Browse Food</span>
        </Link>
      </div>
    </div>
  );
}
