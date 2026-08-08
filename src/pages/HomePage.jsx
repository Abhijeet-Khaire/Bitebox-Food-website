import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories } from "../data/categories";
import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";
import { offers } from "../data/offers";
import { CategoryPill } from "../components/food/CategoryPill";
import { RestaurantCard } from "../components/restaurant/RestaurantCard";
import { FoodCard } from "../components/food/FoodCard";
import { useLocation } from "../context/LocationContext";
import { useToast } from "../context/ToastContext";
import {
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Flame,
  Truck,
  TrendingUp,
  MapPin,
  Percent,
  CheckCircle2,
  Copy,
  ChevronRight,
} from "lucide-react";

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [restaurantFilter, setRestaurantFilter] = useState("all"); // 'all', 'veg', 'fast', 'top'
  const { selectedCity, setIsLocationModalOpen } = useLocation();
  const { showSuccess } = useToast();
  const navigate = useNavigate();

  // Filter foods by selected category
  const filteredFoods = foods.filter((f) => {
    if (selectedCategory === "all") return true;
    return f.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Filter restaurants
  const filteredRestaurants = restaurants.filter((r) => {
    if (restaurantFilter === "veg") return r.isPureVeg;
    if (restaurantFilter === "fast") return r.deliveryTimeMinutes <= 25;
    if (restaurantFilter === "top") return r.rating >= 4.7;
    return true;
  });

  const copyCouponCode = (code) => {
    navigator.clipboard?.writeText(code);
    showSuccess("Code Copied!", `Promo code "${code}" copied to clipboard.`);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative pt-6 sm:pt-10 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 -right-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-[#FF6B35] text-xs font-bold shadow-xs">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B35] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B35]" />
                </span>
                <span>Fastest Doorstep Delivery in {selectedCity.name}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-700 font-semibold">Under 30 mins</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 font-display tracking-tight leading-[1.1]">
                  Craving something <br />
                  <span className="bg-gradient-to-r from-[#FF6B35] via-amber-500 to-orange-600 bg-clip-text text-transparent">
                    delicious?
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed max-w-xl">
                  Discover the best food around you and get it delivered to your doorstep. Freshly cooked biryanis, sourdough pizzas, artisanal burgers, and authentic Indian feasts.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <button
                  onClick={() => navigate("/dishes")}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-orange-500/25 flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <Search size={18} />
                  <span>Explore All Dishes</span>
                </button>
                <button
                  onClick={() => navigate("/restaurants")}
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-orange-50/50 border border-gray-200 hover:border-orange-200 text-gray-800 font-bold text-sm shadow-sm flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <span>View Restaurants</span>
                  <ArrowRight size={16} className="text-[#FF6B35]" />
                </button>
              </div>

              {/* Delivery stats strip */}
              <div className="pt-4 border-t border-orange-200/60 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-gray-900 font-display">50+</h4>
                  <p className="text-xs text-gray-500 font-medium">Gourmet Cuisines</p>
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-gray-900 font-display">25 min</h4>
                  <p className="text-xs text-gray-500 font-medium">Avg. Delivery</p>
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-gray-900 font-display">4.8 ⭐</h4>
                  <p className="text-xs text-gray-500 font-medium">Customer Rating</p>
                </div>
              </div>
            </div>

            {/* Right Hero Column: Animated Composition */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Background Circular Plate Backdrop */}
              <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-orange-400/20 to-amber-300/30 border-8 border-white shadow-2xl flex items-center justify-center relative">
                {/* Central Delicious Burger */}
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80"
                  alt="Gourmet Burger"
                  className="w-60 h-60 sm:w-80 sm:h-80 object-cover rounded-full shadow-2xl animate-float border-4 border-white"
                />

                {/* Floating Card 1: Cheese Burst Pizza (Top Right) */}
                <div className="absolute -top-6 -right-6 sm:-right-8 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white/60 animate-float-reverse flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&auto=format&fit=crop&q=80"
                    alt="Cheese Burst Pizza"
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-gray-900">Cheese Burst Pizza</h5>
                    <p className="text-[11px] font-bold text-[#FF6B35]">₹299 • 4.9⭐</p>
                  </div>
                </div>

                {/* Floating Card 2: Butter Chicken (Bottom Left) */}
                <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white/60 animate-float flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-xl">
                    🍗
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-gray-900">Royal Butter Chicken</h5>
                    <p className="text-[11px] font-medium text-emerald-600">Hot & Spicy Gravy</p>
                  </div>
                </div>

                {/* Floating Pill: Delivery Time (Bottom Right) */}
                <div className="absolute bottom-10 -right-2 bg-gray-900/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full shadow-xl text-xs font-bold flex items-center gap-1.5 border border-white/20">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[9px]">
                    ✓
                  </div>
                  <span>Delivery in 22 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. FOOD CATEGORIES HORIZONTAL SCROLLER */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B35]" />
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Explore What You Love
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display mt-1">
              Food Categories
            </h2>
          </div>
          <Link
            to="/dishes"
            className="text-xs sm:text-sm font-bold text-[#FF6B35] hover:underline flex items-center gap-1"
          >
            <span>See all {foods.length} items</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        {/* Scrollable category list */}
        <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <CategoryPill
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.id}
              onClick={(id) => setSelectedCategory(id)}
            />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. PROMOTIONAL OFFERS & COUPONS BANNER */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {offers.slice(0, 3).map((offer) => (
            <div
              key={offer.id}
              className={`p-5 rounded-3xl bg-gradient-to-r ${offer.bgGradient} text-white shadow-lg relative overflow-hidden flex flex-col justify-between group`}
            >
              {/* Decorative circle */}
              <div className="absolute -right-8 -bottom-8 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${offer.badgeColor}`}>
                    {offer.badge}
                  </span>
                  <span className="text-[11px] text-white/80 font-medium">{offer.validTill}</span>
                </div>
                <h3 className="text-xl font-black font-display tracking-tight">{offer.title}</h3>
                <p className="text-xs text-white/90 mt-1 line-clamp-2 leading-relaxed">
                  {offer.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/20 flex items-center justify-between">
                <div className="font-mono text-xs font-black tracking-widest bg-black/30 backdrop-blur-md px-3 py-1 rounded-xl border border-white/20">
                  {offer.code}
                </div>
                <button
                  onClick={() => copyCouponCode(offer.code)}
                  className="px-3 py-1 rounded-xl bg-white text-gray-900 font-bold text-xs hover:bg-orange-50 shadow-sm flex items-center gap-1.5 transition-transform active:scale-95"
                >
                  <Copy size={12} />
                  <span>Copy</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. POPULAR RESTAURANTS */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Top Rated in {selectedCity.name}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display mt-1">
              Popular Restaurants
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: "all", label: "All Outlets" },
              { id: "veg", label: "Pure Veg 🌱" },
              { id: "fast", label: "Fast Delivery ⚡" },
              { id: "top", label: "Rating 4.7+ ⭐" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setRestaurantFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                  restaurantFilter === f.id
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-gray-200 hover:border-[#FF6B35] text-gray-800 font-bold text-xs shadow-sm hover:shadow-md transition-all"
          >
            <span>View All Restaurants in {selectedCity.name}</span>
            <ArrowRight size={14} className="text-[#FF6B35]" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. TOP PICKED FOOD DISHES */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Handcrafted Specials
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display mt-1">
              {selectedCategory === "all"
                ? "Top Picked Food Items"
                : `${categories.find((c) => c.id === selectedCategory)?.name || ""} Selection`}
            </h2>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            Showing {filteredFoods.length} dishes
          </span>
        </div>

        {/* Foods Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFoods.slice(0, 12).map((food) => (
            <FoodCard key={food.id} food={food} showRestaurantName={true} />
          ))}
        </div>

        {filteredFoods.length > 12 && (
          <div className="mt-8 text-center">
            <Link
              to="/search"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 text-white font-bold text-xs shadow-lg shadow-orange-500/20 hover:scale-105 transition-all"
            >
              <span>Explore All {filteredFoods.length} Dishes</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* 6. HYGIENE & QUALITY COMMITMENT */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#171717] to-gray-900 text-white relative overflow-hidden border border-white/10 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B35]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                ✓ 100% Quality & Safety Assured
              </span>
              <h3 className="text-2xl sm:text-4xl font-black font-display tracking-tight leading-tight">
                Why food lovers across Maharashtra choose BiteBox
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-2xl">
                Every kitchen listed on BiteBox undergoes a 40-point hygiene inspection. We maintain temperature-controlled delivery boxes to ensure your meals arrive steaming hot and intact.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3">
                <div className="flex items-center gap-2.5 text-xs text-gray-200">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Contactless Delivery</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-200">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Tamper-Proof Seals</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-200">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Real-time GPS Tracking</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md text-center max-w-xs w-full">
                <div className="w-14 h-14 rounded-2xl bg-[#FF6B35] text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-orange-500/30 text-2xl">
                  🎁
                </div>
                <h4 className="text-lg font-bold text-white">Get ₹100 Flat OFF</h4>
                <p className="text-xs text-gray-400 mt-1">Use coupon code on your first gourmet order</p>
                <div className="mt-3 font-mono text-sm font-black bg-black/40 text-amber-400 py-1.5 rounded-xl border border-white/10 tracking-widest">
                  WELCOME20
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
