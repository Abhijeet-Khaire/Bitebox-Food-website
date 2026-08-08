import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { VegBadge, RatingBadge } from "../common/Badge";
import { FoodCustomizationModal } from "./FoodCustomizationModal";
import { Plus, Minus, Heart, Sparkles, SlidersHorizontal } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

export function FoodCard({ food, showRestaurantName = false }) {
  const { addItem, items, increaseQuantity, decreaseQuantity } = useCart();
  const { isFoodFavorite, toggleFavoriteFood } = useFavorites();
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const isFav = isFoodFavorite(food.id);

  // Find all cart instances for this food item
  const foodCartItems = items.filter((i) => i.foodId === food.id);
  const totalCountInCart = foodCartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleAddClick = (e) => {
    e.preventDefault();
    if (food.customizable) {
      setIsCustomizeOpen(true);
    } else {
      addItem(food, {}, 1);
    }
  };

  const handleQuantityAdjust = (e, delta) => {
    e.preventDefault();
    if (foodCartItems.length === 1) {
      if (delta > 0) {
        increaseQuantity(foodCartItems[0].cartItemId);
      } else {
        decreaseQuantity(foodCartItems[0].cartItemId);
      }
    } else {
      // If multiple custom configurations, open modal to configure or adjust
      setIsCustomizeOpen(true);
    }
  };

  return (
    <>
      <Link to={`/food/${food.id}`} className="block">
      <div className="group relative bg-white rounded-3xl p-4 border border-gray-100/90 hover:border-orange-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full">
        <div>
          {/* Image & Badges */}
          <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden bg-gray-100 mb-3.5">
            <img
              src={food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"}
              alt={food.name}
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80";
              }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Top row: Veg Badge & Bestseller badge */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
              <VegBadge isVeg={food.isVeg} size="md" className="shadow-md" />
              {food.isBestseller && (
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Sparkles size={10} />
                  Bestseller
                </span>
              )}
            </div>

            {/* Heart Favorite button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleFavoriteFood(food.id, food.name);
              }}
              className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md ${
                isFav
                  ? "bg-rose-500 text-white scale-110"
                  : "bg-white/90 backdrop-blur-md text-gray-700 hover:text-rose-500 hover:scale-110"
              }`}
              aria-label="Favorite food"
            >
              <Heart size={15} className={isFav ? "fill-white" : ""} />
            </button>

            {/* Bottom prep info */}
            {food.prepTime && (
              <div className="absolute bottom-2.5 left-2.5 text-[11px] font-bold text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full">
                ⏱️ {food.prepTime}
              </div>
            )}
          </div>

          {/* Body details */}
          <div>
            {showRestaurantName && food.restaurantName && (
              <span
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `/restaurant/${food.restaurantId}`;
                }}
                className="text-[11px] font-bold text-[#FF6B35] hover:underline block mb-0.5 truncate cursor-pointer"
              >
                {food.restaurantName}
              </span>
            )}

            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-bold text-gray-900 font-display group-hover:text-[#FF6B35] transition-colors line-clamp-1">
                {food.name}
              </h3>
              <RatingBadge rating={food.rating} reviewsCount={food.reviewsCount} size="sm" />
            </div>

            <p className="text-xs text-gray-500 line-clamp-2 mt-1.5 leading-relaxed">
              {food.description}
            </p>
          </div>
        </div>

        {/* Price & Add to Cart button */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-extrabold text-gray-900">
              {formatCurrency(food.price)}
            </span>
            {food.calories && (
              <span className="text-[10px] text-gray-400 block font-medium">
                {food.calories}
              </span>
            )}
          </div>

          {/* Interactive Button */}
          {totalCountInCart > 0 && !food.customizable ? (
            <div className="flex items-center bg-orange-50 border border-[#FF6B35] rounded-xl p-0.5 shadow-sm">
              <button
                onClick={(e) => handleQuantityAdjust(e, -1)}
                className="w-7 h-7 rounded-lg bg-white text-[#FF6B35] font-bold flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors shadow-xs"
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span className="w-7 text-center text-xs font-black text-gray-900">
                {totalCountInCart}
              </span>
              <button
                onClick={(e) => handleQuantityAdjust(e, 1)}
                className="w-7 h-7 rounded-lg bg-white text-[#FF6B35] font-bold flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors shadow-xs"
                aria-label="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddClick}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-[#FF6B35] border border-orange-200 hover:border-[#FF6B35] text-[#FF6B35] hover:text-white text-xs font-bold transition-all shadow-xs hover:shadow-md hover:scale-105 active:scale-95 group/btn"
            >
              <span>+ Add</span>
              {food.customizable && (
                <span className="text-[10px] opacity-75 font-normal flex items-center gap-0.5">
                  <SlidersHorizontal size={10} />
                  Custom
                </span>
              )}
            </button>
          )}
        </div>
      </div>
      </Link>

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
    </>
  );
}
