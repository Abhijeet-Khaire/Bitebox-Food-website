import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";
import { RestaurantCard } from "../components/restaurant/RestaurantCard";
import { FoodCard } from "../components/food/FoodCard";
import { Heart, ArrowRight, ShoppingBag } from "lucide-react";

export function FavoritesPage() {
  const { favoriteRestaurants, favoriteFoods, totalFavoritesCount } = useFavorites();
  const [activeTab, setActiveTab] = useState("all"); // 'all', 'restaurants', 'foods'

  const favRestaurantsList = restaurants.filter((r) => favoriteRestaurants.includes(r.id));
  const favFoodsList = foods.filter((f) => favoriteFoods.includes(f.id));

  if (totalFavoritesCount === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto text-3xl">
          ❤️
        </div>
        <h2 className="text-2xl font-bold text-gray-900 font-display">No Favorites Saved Yet</h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
          Tap the heart icon on any restaurant card or dish to keep them handy for fast ordering!
        </p>
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF6B35] text-white font-bold text-xs shadow-md"
        >
          <span>Explore Top Restaurants</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/80 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display flex items-center gap-2">
            <span>Saved Favorites</span>
            <span className="text-rose-500">❤️</span>
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Your personal collection of loved restaurants and mouthwatering dishes
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-2xl self-start sm:self-auto">
          {[
            { id: "all", label: `All (${totalFavoritesCount})` },
            { id: "restaurants", label: `Restaurants (${favRestaurantsList.length})` },
            { id: "foods", label: `Dishes (${favFoodsList.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Favorite Restaurants Section */}
      {(activeTab === "all" || activeTab === "restaurants") && favRestaurantsList.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 font-display flex items-center gap-2">
            <span>Favorite Restaurants</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
              {favRestaurantsList.length}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favRestaurantsList.map((rest) => (
              <RestaurantCard key={rest.id} restaurant={rest} />
            ))}
          </div>
        </div>
      )}

      {/* Favorite Foods Section */}
      {(activeTab === "all" || activeTab === "foods") && favFoodsList.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-lg font-bold text-gray-900 font-display flex items-center gap-2">
            <span>Favorite Dishes</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
              {favFoodsList.length}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favFoodsList.map((food) => (
              <FoodCard key={food.id} food={food} showRestaurantName={true} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
