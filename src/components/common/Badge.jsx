import React from "react";
import { Star } from "lucide-react";

export function VegBadge({ isVeg, size = "md", className = "" }) {
  const sizeClasses = {
    sm: "w-3.5 h-3.5 p-0.5",
    md: "w-4 h-4 p-0.5",
    lg: "w-5 h-5 p-1",
  };

  const dotSizes = {
    sm: "w-1.5 h-1.5",
    md: "w-2 h-2",
    lg: "w-2.5 h-2.5",
  };

  if (isVeg) {
    return (
      <span
        title="100% Pure Vegetarian"
        className={`inline-flex items-center justify-center border-2 border-emerald-600 rounded-sm bg-white shrink-0 ${sizeClasses[size]} ${className}`}
      >
        <span className={`rounded-full bg-emerald-600 ${dotSizes[size]}`} />
      </span>
    );
  }

  return (
    <span
      title="Non-Vegetarian"
      className={`inline-flex items-center justify-center border-2 border-amber-800 rounded-sm bg-white shrink-0 ${sizeClasses[size]} ${className}`}
    >
      <span className={`w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-amber-800`} />
    </span>
  );
}

export function RatingBadge({ rating, reviewsCount, size = "md", className = "" }) {
  const isHigh = rating >= 4.5;
  const bgClass = isHigh ? "bg-emerald-600 text-white" : "bg-amber-600 text-white";

  return (
    <div className={`inline-flex items-center gap-1 font-bold rounded-lg shadow-sm ${bgClass} ${size === "sm" ? "px-1.5 py-0.5 text-xs" : "px-2 py-1 text-xs md:text-sm"} ${className}`}>
      <span>{rating.toFixed(1)}</span>
      <Star size={size === "sm" ? 11 : 13} className="fill-current" />
      {reviewsCount && (
        <span className="text-white/80 font-normal text-[11px] ml-0.5">({reviewsCount})</span>
      )}
    </div>
  );
}

export function DiscountBadge({ text, className = "" }) {
  if (!text) return null;
  return (
    <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#FF6B35] to-amber-500 text-white shadow-sm tracking-tight ${className}`}>
      <span>🏷️</span>
      <span>{text}</span>
    </div>
  );
}
