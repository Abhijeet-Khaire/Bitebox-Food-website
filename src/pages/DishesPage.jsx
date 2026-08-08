import React, { useState, useMemo } from "react";
import { foods } from "../data/foods";
import { categories } from "../data/categories";
import { FoodCard } from "../components/food/FoodCard";
import { FoodCustomizationModal } from "../components/food/FoodCustomizationModal";
import {
  Search,
  Filter,
  Flame,
  Sparkles,
  SlidersHorizontal,
  ArrowUpDown,
  Utensils,
  Leaf,
  Clock,
  Star,
  RotateCcw,
} from "lucide-react";

export function DishesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [highRatingOnly, setHighRatingOnly] = useState(false);
  const [fastPrepOnly, setFastPrepOnly] = useState(false);
  const [priceTier, setPriceTier] = useState("all"); // 'all' | 'under200' | '200to350' | 'above350'
  const [sortBy, setSortBy] = useState("popular"); // 'popular' | 'priceAsc' | 'priceDesc' | 'rating' | 'calories'

  // Customization modal state
  const [customizingFood, setCustomizingFood] = useState(null);

  const filteredFoods = useMemo(() => {
    return foods
      .filter((food) => {
        // Category filter
        if (selectedCategory !== "all") {
          const matchCat =
            food.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            food.tags?.some((t) => t.toLowerCase().includes(selectedCategory.toLowerCase()));
          if (!matchCat) return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchSearch =
            food.name.toLowerCase().includes(query) ||
            food.description.toLowerCase().includes(query) ||
            food.restaurantName.toLowerCase().includes(query) ||
            food.cuisine?.toLowerCase().includes(query);
          if (!matchSearch) return false;
        }

        // Veg toggle
        if (vegOnly && !food.isVeg) return false;

        // Rating toggle
        if (highRatingOnly && (food.rating || 4.5) < 4.5) return false;

        // Fast prep toggle
        if (fastPrepOnly && parseInt(food.prepTime || "25") > 20) return false;

        // Price tier
        if (priceTier === "under200" && food.price >= 200) return false;
        if (priceTier === "200to350" && (food.price < 200 || food.price > 350)) return false;
        if (priceTier === "above350" && food.price <= 350) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "priceAsc") return a.price - b.price;
        if (sortBy === "priceDesc") return b.price - a.price;
        if (sortBy === "rating") return (b.rating || 4.5) - (a.rating || 4.5);
        if (sortBy === "calories") return (a.calories || 500) - (b.calories || 500);
        return (b.reviewsCount || 500) - (a.reviewsCount || 500);
      });
  }, [
    selectedCategory,
    searchQuery,
    vegOnly,
    highRatingOnly,
    fastPrepOnly,
    priceTier,
    sortBy,
  ]);

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setVegOnly(false);
    setHighRatingOnly(false);
    setFastPrepOnly(false);
    setPriceTier("all");
    setSortBy("popular");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#171717] via-gray-900 to-black text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF6B35]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 border border-orange-500/30">
            <Utensils size={13} />
            <span>Complete Food Directory</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
            Explore All <span className="text-[#FF6B35]">Dishes</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300">
            Browse our entire collection of 30+ freshly prepared pizzas, dum biryanis, gourmet burgers, Indian curries, and handcrafted desserts.
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        {/* Top Controls: Search & Sort */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by dish name, restaurant or ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35] text-xs sm:text-sm font-medium"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2.5 rounded-2xl bg-gray-50 border border-gray-200 text-xs font-bold text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#FF6B35]"
              >
                <option value="popular">🔥 Most Popular</option>
                <option value="rating">⭐ Highest Rated</option>
                <option value="priceAsc">₹ Price: Low to High</option>
                <option value="priceDesc">₹ Price: High to Low</option>
                <option value="calories">⚡ Lowest Calories</option>
              </select>
              <ArrowUpDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            <button
              onClick={handleResetFilters}
              className="p-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
              title="Reset all filters"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Category Pills Horizontal Scroller */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === "all"
                ? "bg-[#FF6B35] text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-[#FF6B35]"
            }`}
          >
            All Items ({foods.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? "bg-[#FF6B35] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-[#FF6B35]"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Quick Filter Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100 text-xs">
          {/* Veg Only */}
          <button
            onClick={() => setVegOnly((v) => !v)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              vegOnly
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
            }`}
          >
            <Leaf size={13} />
            <span>Pure Veg Only</span>
          </button>

          {/* Rating 4.5+ */}
          <button
            onClick={() => setHighRatingOnly((r) => !r)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              highRatingOnly
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-amber-50 hover:text-amber-700"
            }`}
          >
            <Star size={13} className="fill-current" />
            <span>Rating 4.5+</span>
          </button>

          {/* Fast Prep */}
          <button
            onClick={() => setFastPrepOnly((f) => !f)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              fastPrepOnly
                ? "bg-blue-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            <Clock size={13} />
            <span>Under 20 Mins</span>
          </button>

          {/* Price Range Badges */}
          <div className="flex items-center gap-1 ml-auto">
            {[
              { id: "all", label: "All Prices" },
              { id: "under200", label: "< ₹200" },
              { id: "200to350", label: "₹200 - ₹350" },
              { id: "above350", label: "₹350+" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPriceTier(p.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  priceTier === p.id
                    ? "bg-gray-900 text-white shadow-2xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Food Items Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 font-display">
            Showing <span className="text-[#FF6B35]">{filteredFoods.length}</span> Dishes
          </h2>
          <span className="text-xs text-gray-400">All prices inclusive of GST</span>
        </div>

        {filteredFoods.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-orange-100 text-[#FF6B35] flex items-center justify-center text-2xl mx-auto">
              🍽️
            </div>
            <h3 className="text-base font-bold text-gray-900">No dishes match your selected filters</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              Try adjusting your category, price range, or search query to find other tasty dishes.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-bold shadow-sm hover:scale-105 transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onOpenCustomization={(f) => setCustomizingFood(f)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Customization Modal */}
      {customizingFood && (
        <FoodCustomizationModal
          food={customizingFood}
          isOpen={!!customizingFood}
          onClose={() => setCustomizingFood(null)}
        />
      )}
    </div>
  );
}
