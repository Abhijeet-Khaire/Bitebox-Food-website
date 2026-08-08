import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { VegBadge } from "../components/common/Badge";
import { formatCurrency } from "../utils/formatters";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Percent,
  Check,
  X,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { ShareCartModal } from "../components/cart/ShareCartModal";

export function CartPage() {
  const {
    items,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    getBillDetails,
    clearCart,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const navigate = useNavigate();

  const { itemTotal, discount, deliveryFee, taxes, grandTotal, isFreeDelivery } = getBillDetails();

  const handleApplyCouponSubmit = (e) => {
    e.preventDefault();
    if (couponInput) {
      applyCoupon(couponInput);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-orange-100 text-[#FF6B35] flex items-center justify-center mx-auto text-4xl shadow-inner">
          🛒
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
            Your Cart is Empty
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
            Looks like you haven't added anything to your cart yet. Explore gourmet foods and delicious meals!
          </p>
        </div>
        <div>
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FF6B35] text-white font-bold text-xs shadow-xl shadow-orange-500/25 hover:bg-orange-600 transition-all hover:scale-105"
          >
            <ShoppingBag size={16} />
            <span>Discover Food Now</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200/80 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
            Your Food Basket
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Review your selected dishes and apply promotional coupons
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
        >
          <Trash2 size={13} />
          <span>Clear Cart</span>
        </button>
      </div>

      {/* Main Grid: Cart Items on Left, Bill Summary on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          {items.map((item) => {
            const sizeExtra = item.selectedSizeObj?.price || 0;
            const crustExtra = item.selectedCrustObj?.price || 0;
            const toppingsExtra = (item.selectedToppingsList || []).reduce(
              (acc, t) => acc + (t.price || 0),
              0
            );
            const unitPrice = item.price + sizeExtra + crustExtra + toppingsExtra;
            const totalItemPrice = unitPrice * item.quantity;

            return (
              <div
                key={item.cartItemId}
                className="p-4 sm:p-5 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:shadow-md"
              >
                {/* Food Image + Info */}
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <img
                    src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"}
                    alt={item.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"; }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shrink-0 border border-gray-100"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <VegBadge isVeg={item.isVeg} size="sm" />
                      {item.restaurantName && (
                        <span className="text-[10px] font-bold text-gray-400 uppercase truncate">
                          {item.restaurantName}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate">
                      {item.name}
                    </h3>

                    {/* Customization pills */}
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {item.selectedSizeObj && (
                        <span className="text-[10px] bg-orange-50 text-[#FF6B35] font-semibold px-2 py-0.5 rounded-full">
                          {item.selectedSizeObj.name}
                        </span>
                      )}
                      {item.selectedCrustObj && (
                        <span className="text-[10px] bg-gray-100 text-gray-700 font-semibold px-2 py-0.5 rounded-full">
                          {item.selectedCrustObj.name}
                        </span>
                      )}
                      {item.selectedToppingsList?.map((t) => (
                        <span
                          key={t.name}
                          className="text-[10px] bg-amber-50 text-amber-700 font-semibold px-2 py-0.5 rounded-full"
                        >
                          +{t.name}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-bold text-gray-700 block mt-1.5">
                      {formatCurrency(unitPrice)} each
                    </span>
                  </div>
                </div>

                {/* Right controls: Qty selector + Price + Delete */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                  {/* Quantity selector */}
                  <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-0.5">
                    <button
                      onClick={() => decreaseQuantity(item.cartItemId)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-xs transition-all"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-7 text-center text-xs font-black text-gray-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQuantity(item.cartItemId)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-xs transition-all"
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {/* Total item amount */}
                  <div className="text-right">
                    <span className="text-base font-black text-gray-900 block">
                      {formatCurrency(totalItemPrice)}
                    </span>
                    <button
                      onClick={() => removeItem(item.cartItemId)}
                      className="text-[11px] text-gray-400 hover:text-red-500 transition-colors mt-0.5"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Bill Summary & Promo Codes */}
        <div className="lg:col-span-5 space-y-5 sticky top-24">
          {/* Coupon Input Form */}
          <div className="p-5 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Percent size={14} className="text-[#FF6B35]" />
                <span>Apply Promo Coupon</span>
              </span>
              <Link to="/offers" className="text-xs text-[#FF6B35] font-bold hover:underline">
                View all offers
              </Link>
            </div>

            {appliedCoupon ? (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                    <Check size={14} />
                  </div>
                  <div>
                    <span className="text-xs font-black text-emerald-800 font-mono">
                      {appliedCoupon.code}
                    </span>
                    <p className="text-[11px] text-emerald-700">{appliedCoupon.title}</p>
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  className="w-6 h-6 rounded-full hover:bg-emerald-200/60 text-emerald-800 flex items-center justify-center"
                  title="Remove coupon"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCouponSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. BITE50, WELCOME20..."
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs uppercase font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-colors shrink-0"
                >
                  Apply
                </button>
              </form>
            )}

            {/* Quick suggestions */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["BITE50", "WELCOME20", "FOOD10"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => applyCoupon(code)}
                  className="px-2 py-0.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#FF6B35] font-mono text-[10px] font-bold border border-orange-200 transition-colors"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Group Order / Split Bill Trigger */}
          <button
            type="button"
            onClick={() => setIsShareModalOpen(true)}
            className="w-full py-2.5 px-4 rounded-2xl bg-white border border-orange-200 hover:border-[#FF6B35] text-xs font-bold text-gray-800 shadow-2xs flex items-center justify-center gap-2 hover:bg-orange-50/50 transition-all"
          >
            <span>👥</span>
            <span>Split Bill with Friends</span>
          </button>

          {/* Detailed Bill Summary Card */}
          <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-gray-900 font-display">Order Summary</h2>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Item Total</span>
                <span className="font-semibold text-gray-900">{formatCurrency(itemTotal)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                {isFreeDelivery ? (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <span className="line-through text-gray-400">₹40</span> FREE
                  </span>
                ) : (
                  <span className="font-semibold text-gray-900">{formatCurrency(deliveryFee)}</span>
                )}
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Taxes & Restaurant GST (5%)</span>
                <span className="font-semibold text-gray-900">{formatCurrency(taxes)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50/70 p-2 rounded-xl border border-emerald-100">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>- {formatCurrency(discount)}</span>
                </div>
              )}

              <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center text-sm sm:text-base font-black text-gray-900">
                <span>Grand Total</span>
                <span className="text-xl font-black text-[#FF6B35] font-display">
                  {formatCurrency(grandTotal)}
                </span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate("/checkout")}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 hover:opacity-95 text-white font-black text-sm shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 text-center pt-1">
              <ShieldCheck size={13} className="text-emerald-500" />
              <span>Safe & Secure 256-Bit SSL Encrypted Checkout</span>
            </div>
          </div>
        </div>
      </div>

      <ShareCartModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        grandTotal={grandTotal}
      />
    </div>
  );
}
