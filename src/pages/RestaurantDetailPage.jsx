import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";
import { FoodCard } from "../components/food/FoodCard";
import { RatingBadge, VegBadge, DiscountBadge } from "../components/common/Badge";
import { useFavorites } from "../context/FavoritesContext";
import { useToast } from "../context/ToastContext";
import {
  Clock,
  MapPin,
  Heart,
  ShieldCheck,
  Search,
  Sparkles,
  ArrowLeft,
  Info,
  Copy,
} from "lucide-react";
import { formatCurrency } from "../utils/formatters";

export function RestaurantDetailPage() {
  const { id } = useParams();
  const { isRestaurantFavorite, toggleFavoriteRestaurant } = useFavorites();
  const { showSuccess } = useToast();

  const [menuSearch, setMenuSearch] = useState("");
  const [activeMenuTab, setActiveMenuTab] = useState("All");

  const restaurant = restaurants.find((r) => r.id === id || r.slug === id) || restaurants[0];
  const isFav = isRestaurantFavorite(restaurant.id);

  // Foods belonging to this restaurant
  const restaurantFoods = foods.filter((f) => f.restaurantId === restaurant.id);

  // Available categories in this restaurant's menu
  const menuCategories = ["All", ...(restaurant.menuCategories || ["Recommended", "Main Course", "Sides", "Desserts", "Drinks"])];

  const filteredFoods = restaurantFoods.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
      f.description.toLowerCase().includes(menuSearch.toLowerCase()) ||
      f.category.toLowerCase().includes(menuSearch.toLowerCase());

    const matchesCategory =
      activeMenuTab === "All" ||
      (activeMenuTab === "Recommended" && f.isBestseller) ||
      f.category.toLowerCase().includes(activeMenuTab.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const copyCoupon = (code) => {
    navigator.clipboard?.writeText(code);
    showSuccess("Code Copied!", `Promo code "${code}" ready for checkout.`);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to all restaurants</span>
        </Link>
      </div>

      {/* Cover Banner Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-64 sm:h-80 md:h-96 rounded-3xl overflow-hidden shadow-xl bg-gray-900">
          <img
            src={restaurant.coverImage || restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Top action: Favorite */}
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => toggleFavoriteRestaurant(restaurant.id, restaurant.name)}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform shadow-lg ${
                isFav
                  ? "bg-rose-500 text-white scale-110"
                  : "bg-white/90 backdrop-blur-md text-gray-800 hover:text-rose-500 hover:scale-105"
              }`}
              aria-label="Save restaurant"
            >
              <Heart size={20} className={isFav ? "fill-white" : ""} />
            </button>
          </div>

          {/* Restaurant Header Information on Cover */}
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {restaurant.isPureVeg && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-[11px] font-black uppercase flex items-center gap-1">
                  <VegBadge isVeg={true} size="sm" />
                  Pure Veg
                </span>
              )}
              {restaurant.safetyBadge && (
                <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-amber-300 text-[11px] font-bold flex items-center gap-1 border border-white/10">
                  <ShieldCheck size={12} />
                  {restaurant.safetyBadge}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-white">
              {restaurant.name}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 font-medium max-w-2xl line-clamp-2">
              {restaurant.cuisine} • {restaurant.area || restaurant.city}
            </p>

            {/* Quick badges row */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-200">
              <RatingBadge rating={restaurant.rating} reviewsCount={restaurant.reviewsCount} size="md" />
              <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <Clock size={14} className="text-[#FF6B35]" />
                {restaurant.deliveryTime}
              </span>
              <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <MapPin size={14} className="text-[#FF6B35]" />
                {restaurant.distance}
              </span>
              <span className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                {formatCurrency(restaurant.priceForTwo)} for two
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Offers & Details Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Active Offer Card */}
          {restaurant.discount && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/15 to-amber-500/10 border border-orange-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#FF6B35]">
                  Active Outlet Offer
                </span>
                <h4 className="text-sm font-bold text-gray-900">{restaurant.discount}</h4>
              </div>
              {restaurant.discountCode && (
                <button
                  onClick={() => copyCoupon(restaurant.discountCode)}
                  className="px-3 py-1.5 rounded-xl bg-[#FF6B35] text-white font-mono text-xs font-bold shadow-xs hover:bg-orange-600 flex items-center gap-1"
                >
                  <span>{restaurant.discountCode}</span>
                  <Copy size={12} />
                </button>
              )}
            </div>
          )}

          {/* Operating hours */}
          <div className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6B35] flex items-center justify-center shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase">Opening Hours</span>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900">{restaurant.openingHours}</h4>
            </div>
          </div>

          {/* Address */}
          <div className="p-4 rounded-2xl bg-white border border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase">Location & Address</span>
              <h4 className="text-xs font-semibold text-gray-800 line-clamp-1">{restaurant.address}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Categories Bar & In-Menu Search */}
      <div className="sticky top-16 z-30 bg-[#FFF8F2]/95 backdrop-blur-md py-3 border-y border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Horizontal Menu Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 no-scrollbar">
              {menuCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveMenuTab(cat)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 ${
                    activeMenuTab === cat
                      ? "bg-gray-900 text-white shadow-md"
                      : "bg-white border border-gray-200 text-gray-700 hover:border-orange-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* In-menu search */}
            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search in this menu..."
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-display">
            {activeMenuTab === "All" ? "Full Menu Selection" : `${activeMenuTab} Menu`}
          </h2>
          <span className="text-xs font-semibold text-gray-500">
            {filteredFoods.length} items available
          </span>
        </div>

        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFoods.map((food) => (
              <FoodCard key={food.id} food={food} showRestaurantName={false} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 p-8">
            <h3 className="text-base font-bold text-gray-800">No dishes match this category</h3>
            <p className="text-xs text-gray-500 mt-1">Try selecting "All" or searching for another dish.</p>
            <button
              onClick={() => {
                setActiveMenuTab("All");
                setMenuSearch("");
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-bold"
            >
              Show All Menu Items
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
