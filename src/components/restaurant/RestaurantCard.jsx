import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import { RatingBadge, VegBadge, DiscountBadge } from "../common/Badge";
import { Clock, MapPin, Heart, Sparkles } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

export function RestaurantCard({ restaurant }) {
  const { isRestaurantFavorite, toggleFavoriteRestaurant } = useFavorites();
  const isFav = isRestaurantFavorite(restaurant.id);

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavoriteRestaurant(restaurant.id, restaurant.name);
  };

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100/80 hover:border-orange-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Cover Image Container */}
      <Link to={`/restaurant/${restaurant.id}`} className="relative block h-48 sm:h-52 w-full overflow-hidden bg-gray-100">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5">
            {restaurant.isPureVeg && (
              <span className="px-2 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
                <VegBadge isVeg={true} size="sm" />
                Pure Veg
              </span>
            )}
            {restaurant.featured && (
              <span className="px-2 py-1 rounded-full bg-black/70 backdrop-blur-md text-amber-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={10} />
                Top Pick
              </span>
            )}
          </div>

          {/* Heart Button */}
          <button
            onClick={handleHeartClick}
            className={`pointer-events-auto w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
              isFav
                ? "bg-rose-500 text-white scale-110"
                : "bg-white/90 backdrop-blur-md text-gray-700 hover:text-rose-500 hover:scale-110"
            }`}
            aria-label="Save restaurant"
          >
            <Heart size={16} className={isFav ? "fill-white" : ""} />
          </button>
        </div>

        {/* Bottom image overlay stats */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold pointer-events-none">
          <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full">
            <Clock size={12} className="text-orange-400" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full">
            <MapPin size={12} className="text-orange-400" />
            <span>{restaurant.distance}</span>
          </div>
        </div>
      </Link>

      {/* Restaurant Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link to={`/restaurant/${restaurant.id}`}>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display group-hover:text-[#FF6B35] transition-colors line-clamp-1">
                  {restaurant.name}
                </h3>
              </Link>
              <p className="text-xs text-gray-500 line-clamp-1 mt-0.5 font-medium">
                {restaurant.cuisine}
              </p>
            </div>
            <RatingBadge rating={restaurant.rating} reviewsCount={restaurant.reviewsCount} size="sm" />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-gray-500 border-t border-dashed border-gray-100 pt-2.5">
            <span className="font-semibold text-gray-700">
              {formatCurrency(restaurant.priceForTwo)} for two
            </span>
            <span className="text-[11px] text-gray-400">
              {restaurant.area || restaurant.city}
            </span>
          </div>
        </div>

        {/* Discount badge row */}
        {restaurant.discount && (
          <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center gap-2">
            <DiscountBadge text={restaurant.discount} className="w-full justify-center text-[11px]" />
          </div>
        )}
      </div>
    </div>
  );
}
