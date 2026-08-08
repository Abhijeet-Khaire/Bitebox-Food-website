import React from "react";

export function CategoryPill({ category, isSelected, onClick }) {
  return (
    <button
      onClick={() => onClick(category.id)}
      className={`group flex flex-col items-center justify-center p-3 sm:p-4 rounded-3xl transition-all duration-300 min-w-[90px] sm:min-w-[110px] shrink-0 border ${
        isSelected
          ? "bg-gradient-to-b from-orange-500 to-[#FF6B35] text-white border-transparent shadow-lg shadow-orange-500/25 scale-105"
          : "bg-white text-gray-700 border-gray-100 hover:border-orange-200 hover:shadow-md hover:-translate-y-1"
      }`}
    >
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl transition-transform group-hover:scale-110 mb-2 ${
          isSelected ? "bg-white/20" : "bg-orange-50"
        }`}
      >
        <span>{category.icon}</span>
      </div>
      <span
        className={`text-xs sm:text-sm font-bold tracking-tight text-center ${
          isSelected ? "text-white" : "text-gray-900"
        }`}
      >
        {category.name}
      </span>
      {category.count && (
        <span
          className={`text-[10px] font-medium mt-0.5 ${
            isSelected ? "text-white/80" : "text-gray-400"
          }`}
        >
          {category.count} items
        </span>
      )}
    </button>
  );
}
