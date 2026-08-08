import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { foods } from "../../data/foods";
import { restaurants } from "../../data/restaurants";
import { VegBadge } from "./Badge";
import { formatCurrency } from "../../utils/formatters";
import { Search, X, ArrowRight, Sparkles, Store, Utensils } from "lucide-react";

export function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedFoods = query.trim()
    ? foods
        .filter(
          (f) =>
            f.name.toLowerCase().includes(query.toLowerCase()) ||
            f.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const matchedRestaurants = query.trim()
    ? restaurants
        .filter(
          (r) =>
            r.name.toLowerCase().includes(query.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 3)
    : [];

  const handleSelectFood = (food) => {
    onClose();
    navigate(`/food/${food.id}`);
  };

  const handleSelectRestaurant = (rest) => {
    onClose();
    navigate(`/restaurant/${rest.id}`);
  };

  const handleSearchAll = () => {
    if (query.trim()) {
      onClose();
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 bg-black/70 backdrop-blur-sm animate-pop">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-orange-100 overflow-hidden relative">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Search size={20} className="text-[#FF6B35] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search pizza, biryani, burgers, restaurants..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearchAll();
            }}
            className="flex-1 text-sm sm:text-base font-semibold text-gray-900 focus:outline-none placeholder-gray-400 bg-transparent"
          />
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors text-xs"
          >
            <X size={14} />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="space-y-3 py-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                Popular Quick Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {["Cheese Burst Pizza", "Butter Chicken", "Biryani", "Burger", "Cold Coffee", "Momos"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setQuery(item);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-orange-50/80 hover:bg-orange-100 text-xs font-bold text-gray-800 transition-colors flex items-center gap-1.5"
                    >
                      <span>{item}</span>
                    </button>
                  )
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Matched Dishes */}
              {matchedFoods.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 flex items-center gap-1">
                    <Utensils size={12} />
                    <span>Dishes</span>
                  </span>
                  <div className="space-y-1">
                    {matchedFoods.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => handleSelectFood(f)}
                        className="p-2.5 rounded-2xl hover:bg-orange-50/70 border border-transparent hover:border-orange-100 cursor-pointer flex items-center justify-between transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={f.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"}
                            alt={f.name}
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"; }}
                            className="w-10 h-10 rounded-xl object-cover"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <VegBadge isVeg={f.isVeg} size="sm" />
                              <h4 className="text-xs font-bold text-gray-900">{f.name}</h4>
                            </div>
                            <span className="text-[10px] text-gray-400">{f.restaurantName}</span>
                          </div>
                        </div>
                        <span className="text-xs font-black text-gray-900">
                          {formatCurrency(f.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Restaurants */}
              {matchedRestaurants.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 flex items-center gap-1">
                    <Store size={12} />
                    <span>Restaurants</span>
                  </span>
                  <div className="space-y-1">
                    {matchedRestaurants.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => handleSelectRestaurant(r)}
                        className="p-2.5 rounded-2xl hover:bg-orange-50/70 border border-transparent hover:border-orange-100 cursor-pointer flex items-center justify-between transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={r.image}
                            alt={r.name}
                            className="w-10 h-10 rounded-xl object-cover"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-gray-900">{r.name}</h4>
                            <span className="text-[10px] text-gray-400">{r.cuisine}</span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-amber-600">{r.rating} ⭐</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Search Action CTA */}
              <button
                onClick={handleSearchAll}
                className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-[#FF6B35] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>View all search results for "{query}"</span>
                <ArrowRight size={14} />
              </button>
            </>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-gray-50 border-t border-gray-100 text-[11px] text-gray-400 flex items-center justify-between">
          <span>Press ↵ to search</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
