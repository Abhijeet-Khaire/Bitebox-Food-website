import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Search, ShoppingBag, Heart, PackageCheck } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";

export function MobileBottomNav() {
  const location = useLocation();
  const { getCartCount } = useCart();
  const { totalFavoritesCount } = useFavorites();
  const cartCount = getCartCount();

  const tabs = [
    { label: "Home", path: "/", icon: Home },
    { label: "Search", path: "/search", icon: Search },
    { label: "Orders", path: "/orders", icon: PackageCheck },
    { label: "Favorites", path: "/favorites", icon: Heart, badge: totalFavoritesCount },
    { label: "Cart", path: "/cart", icon: ShoppingBag, badge: cartCount, isCart: true },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-gray-200/80 px-2 py-1.5 shadow-xl">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.label}
              to={tab.path}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all relative ${
                isActive ? "text-[#FF6B35] font-bold" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <div className="relative">
                <Icon size={20} className={isActive ? "stroke-[2.5]" : "stroke-[1.8]"} />
                {tab.badge > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center text-white ${
                      tab.isCart ? "bg-[#FF6B35]" : "bg-rose-500"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
