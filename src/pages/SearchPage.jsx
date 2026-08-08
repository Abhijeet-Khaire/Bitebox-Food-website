import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { foods } from "../data/foods";
import { restaurants } from "../data/restaurants";
import { categories } from "../data/categories";
import { FoodCard } from "../components/food/FoodCard";
import { RestaurantCard } from "../components/restaurant/RestaurantCard";
import { Search, X, Sparkles, TrendingUp, History, ArrowRight } from "lucide-react";

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem("bitebox_recent_searches");
    return saved ? JSON.parse(saved) : ["Pizza", "Butter Chicken", "Biryani", "Burger", "Momos"];
  });

  const popularSuggestions = [
    "Cheese Burst Pizza",
    "Butter Chicken",
    "Hyderabadi Biryani",
    "Pav Bhaji",
    "Hakka Noodles",
    "Cold Coffee",
    "Gulab Jamun",
  ];

  useEffect(() => {
    if (query) {
      setSearchParams({ q: query }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }, [query, setSearchParams]);

  const handleSearchSubmit = (searchTerm) => {
    if (!searchTerm.trim()) return;
    const clean = searchTerm.trim();
    setQuery(clean);
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== clean.toLowerCase());
      const updated = [clean, ...filtered].slice(0, 8);
      localStorage.setItem("bitebox_recent_searches", JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("bitebox_recent_searches");
  };

  // Filter matched dishes
  const matchedFoods = foods.filter((f) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      f.name.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      (f.restaurantName && f.restaurantName.toLowerCase().includes(q))
    );
  });

  // Filter matched restaurants
  const matchedRestaurants = restaurants.filter((r) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      (r.cuisines || []).some((c) => c.toLowerCase().includes(q)) ||
      r.city.toLowerCase().includes(q) ||
      r.area.toLowerCase().includes(q)
    );
  });

  const hasQuery = query.trim().length > 0;
  const hasResults = matchedFoods.length > 0 || matchedRestaurants.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Large Interactive Search Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 font-display">
          Search for dishes, restaurants or cuisines...
        </h1>
        <p className="text-xs sm:text-sm text-gray-500">
          Instant live search across 50+ dishes and 10+ gourmet partner kitchens
        </p>

        {/* Large search input */}
        <div className="relative mt-4">
          <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-[#FF6B35]" size={22} />
          <input
            type="text"
            autoFocus
            placeholder="Try typing 'pizza', 'biryani', 'burger'..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearchSubmit(query);
            }}
            className="w-full pl-12 sm:pl-14 pr-12 py-4 rounded-3xl bg-white border-2 border-orange-200 focus:border-[#FF6B35] shadow-lg shadow-orange-500/5 text-base sm:text-lg text-gray-900 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Popular query chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
            <TrendingUp size={13} className="text-[#FF6B35]" /> Trending:
          </span>
          {popularSuggestions.map((s) => (
            <button
              key={s}
              onClick={() => handleSearchSubmit(s)}
              className="px-3 py-1 rounded-full bg-white border border-gray-200 hover:border-orange-300 text-xs font-semibold text-gray-700 hover:text-[#FF6B35] transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Searches */}
      {!hasQuery && recentSearches.length > 0 && (
        <div className="max-w-2xl mx-auto bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
              <History size={14} className="text-gray-400" />
              Recent Searches
            </span>
            <button
              onClick={clearRecentSearches}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term) => (
              <button
                key={term}
                onClick={() => handleSearchSubmit(term)}
                className="px-3.5 py-1.5 rounded-2xl bg-orange-50/70 border border-orange-100 text-xs font-bold text-gray-800 hover:bg-orange-100 transition-colors flex items-center gap-1.5"
              >
                <span>{term}</span>
                <ArrowRight size={12} className="text-[#FF6B35]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Section */}
      {hasQuery && (
        <div className="space-y-12">
          {/* Matched Dishes */}
          {matchedFoods.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-200/80 pb-3">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-display flex items-center gap-2">
                  <span>Dishes found for "{query}"</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-orange-100 text-[#FF6B35] font-black">
                    {matchedFoods.length}
                  </span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {matchedFoods.map((food) => (
                  <FoodCard key={food.id} food={food} showRestaurantName={true} />
                ))}
              </div>
            </div>
          )}

          {/* Matched Restaurants */}
          {matchedRestaurants.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-200/80 pb-3">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-display flex items-center gap-2">
                  <span>Restaurants matching "{query}"</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-black">
                    {matchedRestaurants.length}
                  </span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {matchedRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </div>
          )}

          {/* No matches empty state */}
          {!hasResults && (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 space-y-4 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-orange-100 text-[#FF6B35] flex items-center justify-center mx-auto text-2xl">
                🔍
              </div>
              <h3 className="text-xl font-bold text-gray-900">No dishes or restaurants found</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We couldn't find any results for "<span className="font-bold text-gray-700">{query}</span>". Try searching for pizza, biryani, burgers, pasta, or cold coffee.
              </p>
              <button
                onClick={() => setQuery("")}
                className="px-5 py-2.5 rounded-2xl bg-[#FF6B35] text-white text-xs font-bold shadow-md hover:bg-orange-600 transition-colors"
              >
                Clear Search & Explore All
              </button>
            </div>
          )}
        </div>
      )}

      {/* Suggested Popular Categories if no query */}
      {!hasQuery && (
        <div className="space-y-4 pt-6">
          <h3 className="text-lg font-bold text-gray-900 font-display">Popular Food Categories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(1).map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleSearchSubmit(cat.name)}
                className="p-4 rounded-3xl bg-white border border-gray-100 hover:border-orange-300 hover:shadow-md transition-all text-center group"
              >
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h4 className="text-xs font-bold text-gray-900">{cat.name}</h4>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
