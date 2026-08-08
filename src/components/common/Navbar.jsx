import React, { useState, useEffect } from "react";
import { Link, useLocation as useRouterLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useLocation } from "../../context/LocationContext";
import { useAuth } from "../../context/AuthContext";
import {
  MapPin,
  Search,
  ShoppingBag,
  Heart,
  User,
  Shield,
  Percent,
  Compass,
  Clock,
  Sparkles,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

export function Navbar({ onOpenSearchModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getCartCount, getBillDetails, setIsCartDrawerOpen } = useCart();
  const { totalFavoritesCount } = useFavorites();
  const { selectedCity, setIsLocationModalOpen } = useLocation();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const routerLocation = useRouterLocation();
  const navigate = useNavigate();

  const cartCount = getCartCount();
  const { grandTotal } = getBillDetails();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Restaurants", path: "/restaurants" },
    { label: "Offers", path: "/offers", badge: "50% OFF" },
    { label: "Orders", path: "/orders" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-2.5 shadow-md shadow-orange-950/5"
          : "bg-[#FFF8F2] py-3.5 border-b border-orange-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          {/* Logo & Location */}
          <div className="flex items-center gap-4 lg:gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-amber-500 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
                🍔
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-gray-900 font-display flex items-center gap-1">
                  Bite<span className="text-[#FF6B35]">Box</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </span>
                <span className="text-[10px] font-medium text-gray-400 -mt-1 hidden sm:block tracking-wide">
                  Good food. Great mood.
                </span>
              </div>
            </Link>

            {/* Location Selector Pill */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-orange-200/80 hover:border-[#FF6B35] hover:bg-orange-50/50 shadow-sm transition-all text-xs font-semibold text-gray-700 max-w-[200px] sm:max-w-xs truncate group"
              title="Change Delivery City"
            >
              <MapPin size={14} className="text-[#FF6B35] shrink-0 group-hover:animate-bounce" />
              <span className="font-bold text-gray-900">{selectedCity.name}</span>
              <span className="text-gray-400 hidden md:inline truncate">({selectedCity.area.split("/")[0]})</span>
              <ChevronDown size={13} className="text-gray-400 shrink-0 group-hover:text-gray-700 transition-colors" />
            </button>
          </div>

          {/* Compact Search Pill */}
          <button
            onClick={() => (onOpenSearchModal ? onOpenSearchModal() : navigate("/search"))}
            className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-orange-200/80 hover:border-[#FF6B35] hover:bg-orange-50/50 shadow-sm transition-all text-xs text-gray-500 hover:text-gray-900 group shrink-0"
            title="Search dishes, restaurants (⌘K)"
          >
            <Search size={14} className="text-gray-400 group-hover:text-[#FF6B35] transition-colors shrink-0" />
            <span className="font-semibold whitespace-nowrap text-xs text-gray-600">Search</span>
            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200">
              ⌘K
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = routerLocation.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "text-[#FF6B35] bg-orange-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white/60"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {link.label}
                    {link.badge && (
                      <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                        {link.badge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Action Icons: Admin, Favorites, Cart, Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Admin Dashboard Shortcut */}
            <Link
              to="/admin"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gray-900 text-white hover:bg-black text-xs font-bold shadow-sm hover:scale-105 transition-all"
              title="Admin Portal"
            >
              <Shield size={13} className="text-amber-400" />
              <span>Admin</span>
            </Link>

            {/* Favorites Icon */}
            <Link
              to="/favorites"
              className="relative p-2.5 rounded-2xl bg-white border border-gray-200 hover:border-rose-300 hover:bg-rose-50/50 text-gray-700 hover:text-rose-500 shadow-sm transition-all group"
              title="Saved Favorites"
            >
              <Heart size={18} className={totalFavoritesCount > 0 ? "fill-rose-500 text-rose-500" : ""} />
              {totalFavoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 text-white font-black text-[10px] flex items-center justify-center shadow-md animate-pop">
                  {totalFavoritesCount}
                </span>
              )}
            </Link>

            {/* Cart Button with slide-over drawer toggle */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 text-white hover:opacity-95 shadow-md shadow-orange-500/25 text-xs font-bold transition-all hover:scale-105"
              title="Quick Cart Drawer"
            >
              <div className="relative">
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gray-900 text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-bold">
                {cartCount > 0 ? formatCurrency(grandTotal) : "Cart"}
              </span>
            </button>

            {/* User Profile */}
            <Link
              to={isAuthenticated ? "/profile" : "/login"}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl bg-white border border-gray-200 hover:border-[#FF6B35] text-xs font-bold text-gray-800 shadow-sm transition-all"
            >
              {isAuthenticated && user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-xl object-cover ring-2 ring-orange-200"
                />
              ) : (
                <div className="w-7 h-7 rounded-xl bg-orange-100 text-[#FF6B35] flex items-center justify-center">
                  <User size={15} />
                </div>
              )}
              <span className="hidden lg:inline text-xs font-bold truncate max-w-[100px]">
                {isAuthenticated ? user?.name?.split(" ")[0] : "Sign In"}
              </span>
            </Link>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-white border border-gray-200 text-gray-700"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-gray-200/80 pb-2 space-y-2 animate-pop">
            <button
              onClick={() => {
                navigate("/search");
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-gray-200 text-xs font-medium text-gray-500"
            >
              <Search size={16} className="text-[#FF6B35]" />
              <span>Search dishes, restaurants...</span>
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-xl bg-white border border-gray-100 text-xs font-bold text-gray-800 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[9px] bg-orange-500 text-white px-1.5 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="col-span-2 p-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <Shield size={14} className="text-amber-400" />
                <span>Admin Dashboard</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
