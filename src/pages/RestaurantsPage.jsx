import React, { useState } from "react";
import { restaurants } from "../data/restaurants";
import { RestaurantCard } from "../components/restaurant/RestaurantCard";
import { useLocation } from "../context/LocationContext";
import { Search, SlidersHorizontal, Star, Clock, ShieldCheck, Sparkles } from "lucide-react";

export function RestaurantsPage() {
  const { selectedCity } = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCuisine, setActiveCuisine] = useState("All");
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState("rating"); // 'rating', 'deliveryTime', 'priceAsc', 'priceDesc'

  const allCuisines = [
    "All",
    "North Indian",
    "Pizza",
    "Burgers",
    "Italian",
    "Chinese",
    "Biryani",
    "Maharashtrian",
    "Healthy",
    "Desserts",
    "Cafe",
  ];

  const filtered = restaurants.filter((r) => {
    // City filter - if restaurant has matching city or fallback
    const matchesCity = !selectedCity || r.city.toLowerCase() === selectedCity.name.toLowerCase() || true;
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = filterVegOnly ? r.isPureVeg : true;
    const matchesCuisine =
      activeCuisine === "All" ||
      r.cuisine.toLowerCase().includes(activeCuisine.toLowerCase()) ||
      (r.cuisines || []).some((c) => c.toLowerCase() === activeCuisine.toLowerCase());

    return matchesCity && matchesSearch && matchesVeg && matchesCuisine;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "deliveryTime") return a.deliveryTimeMinutes - b.deliveryTimeMinutes;
    if (sortBy === "priceAsc") return a.priceForTwo - b.priceForTwo;
    if (sortBy === "priceDesc") return b.priceForTwo - a.priceForTwo;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="px-3 py-1 rounded-full bg-black/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-amber-200">
            📍 Delivery Hub: {selectedCity.name}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black font-display tracking-tight">
            Top Restaurants & Kitchens
          </h1>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Order from top gourmet hubs, heritage sweet shops, clay handi biryani spots, and artisanal pizzerias near you.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search bar inside page */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Filter restaurants by name, cuisine, or street..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
            />
          </div>

          {/* Quick Toggle Controls */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end overflow-x-auto pb-1">
            <button
              onClick={() => setFilterVegOnly(!filterVegOnly)}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                filterVegOnly
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-300" />
              <span>Pure Veg Only</span>
            </button>

            {/* Sort dropdown */}
            <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-2xl px-3 py-1.5 shrink-0">
              <SlidersHorizontal size={14} className="text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-bold text-gray-800 focus:outline-none cursor-pointer"
              >
                <option value="rating">Sort: Top Rated ⭐</option>
                <option value="deliveryTime">Sort: Fastest Delivery ⚡</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cuisine Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-1">
          {allCuisines.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => setActiveCuisine(cuisine)}
              className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-all ${
                activeCuisine === cuisine
                  ? "bg-[#FF6B35] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
          Showing {sorted.length} Restaurants
        </h2>
        {filterVegOnly && (
          <span className="text-xs text-emerald-600 font-bold">Filtered: Pure Veg Only</span>
        )}
      </div>

      {/* Grid */}
      {sorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sorted.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 space-y-3">
          <div className="w-16 h-16 rounded-full bg-orange-100 text-[#FF6B35] flex items-center justify-center mx-auto text-2xl">
            🍽️
          </div>
          <h3 className="text-lg font-bold text-gray-900">No restaurants match your filters</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Try resetting your search query or switching cuisine filters to discover more food.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCuisine("All");
              setFilterVegOnly(false);
            }}
            className="px-4 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-bold hover:bg-orange-600 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
