import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { foods } from "../data/foods";
import { FoodCard } from "../components/food/FoodCard";
import { FoodCustomizationModal } from "../components/food/FoodCustomizationModal";
import { VegBadge, RatingBadge } from "../components/common/Badge";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { formatCurrency } from "../utils/formatters";
import {
  ArrowLeft,
  Heart,
  Plus,
  Minus,
  Sparkles,
  Flame,
  Clock,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export function FoodDetailPage() {
  const { id } = useParams();
  const { addItem, getItemQuantity, increaseQuantity, decreaseQuantity, items } = useCart();
  const { isFoodFavorite, toggleFavoriteFood } = useFavorites();
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const food = foods.find((f) => f.id === id) || foods[0];
  const isFav = isFoodFavorite(food.id);

  // Related dishes in same category
  const relatedFoods = foods.filter((f) => f.category === food.category && f.id !== food.id);

  const quantityInCart = getItemQuantity(food.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </div>

      {/* Main Food Showcase Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm">
        {/* Left: Food Image */}
        <div className="lg:col-span-6 relative">
          <div className="h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-xl bg-gray-100 relative group">
            <img
              src={food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"}
              alt={food.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80";
              }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <VegBadge isVeg={food.isVeg} size="lg" className="shadow-lg" />
              {food.isBestseller && (
                <span className="px-3 py-1 rounded-full bg-amber-500 text-white font-black text-xs uppercase tracking-wider shadow-md">
                  ★ Bestseller
                </span>
              )}
            </div>

            <button
              onClick={() => toggleFavoriteFood(food.id, food.name)}
              className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center transition-transform shadow-lg ${
                isFav
                  ? "bg-rose-500 text-white scale-110"
                  : "bg-white/90 backdrop-blur-md text-gray-800 hover:text-rose-500 hover:scale-105"
              }`}
            >
              <Heart size={20} className={isFav ? "fill-white" : ""} />
            </button>
          </div>
        </div>

        {/* Right: Food Details & Customization CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            {food.restaurantName && (
              <Link
                to={`/restaurant/${food.restaurantId}`}
                className="text-xs font-bold text-[#FF6B35] hover:underline block uppercase tracking-wider"
              >
                Prepared by {food.restaurantName}
              </Link>
            )}
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 font-display">
              {food.name}
            </h1>
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 pt-1">
              <RatingBadge rating={food.rating} reviewsCount={food.reviewsCount} size="md" />
              {food.prepTime && (
                <span className="flex items-center gap-1">
                  <Clock size={14} className="text-[#FF6B35]" />
                  {food.prepTime}
                </span>
              )}
              {food.calories && (
                <span className="flex items-center gap-1">
                  <Flame size={14} className="text-orange-500" />
                  {food.calories}
                </span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{food.description}</p>

          {/* Value props */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center gap-2 text-xs font-bold text-gray-800">
              <CheckCircle2 size={16} className="text-[#FF6B35] shrink-0" />
              <span>Handcrafted to order</span>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex items-center gap-2 text-xs font-bold text-gray-800">
              <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
              <span>Hygiene Sealed Box</span>
            </div>
          </div>

          {/* Price & Add to Cart button */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Price</span>
              <span className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
                {formatCurrency(food.price)}
              </span>
            </div>

            <button
              onClick={() => {
                if (food.customizable) {
                  setIsCustomizeOpen(true);
                } else {
                  addItem(food, {}, 1);
                }
              }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 text-white font-bold text-sm shadow-xl shadow-orange-500/25 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>+ Add to Cart</span>
              <Sparkles size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Related Dishes */}
      {relatedFoods.length > 0 && (
        <div className="space-y-4 pt-6">
          <h3 className="text-xl font-bold text-gray-900 font-display">
            You might also love with this
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedFoods.slice(0, 4).map((f) => (
              <FoodCard key={f.id} food={f} showRestaurantName={true} />
            ))}
          </div>
        </div>
      )}

      {/* Customization modal */}
      {isCustomizeOpen && (
        <FoodCustomizationModal
          food={food}
          isOpen={isCustomizeOpen}
          onClose={() => setIsCustomizeOpen(false)}
          onAddToCart={(foodObj, customization, qty) => {
            addItem(foodObj, customization, qty);
          }}
        />
      )}
    </div>
  );
}
