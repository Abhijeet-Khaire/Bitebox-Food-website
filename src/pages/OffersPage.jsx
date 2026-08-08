import React from "react";
import { Link } from "react-router-dom";
import { offers } from "../data/offers";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { Percent, Copy, Sparkles, Check, ArrowRight } from "lucide-react";

export function OffersPage() {
  const { applyCoupon, appliedCoupon } = useCart();
  const { showSuccess } = useToast();

  const handleCopyAndApply = (offer) => {
    navigator.clipboard?.writeText(offer.code);
    applyCoupon(offer.code);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header Banner */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-amber-200">
            <Sparkles size={14} />
            <span>Exclusive BiteBox Deals & Promo Codes</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight">
            Craving more food, <br />spending less money?
          </h1>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Apply verified discount coupons, unlock 50% mega savings, and enjoy 100% free delivery across your favorite partner restaurants.
          </p>
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer) => {
          const isCurrentActive = appliedCoupon?.code === offer.code;

          return (
            <div
              key={offer.id}
              className="bg-white rounded-3xl p-6 border border-gray-100/90 hover:border-orange-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Top Accent Strip */}
              <div
                className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${offer.bgGradient}`}
              />

              <div className="space-y-4">
                {/* Badge and Valid till */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${offer.badgeColor} shadow-xs`}
                  >
                    {offer.badge}
                  </span>
                  <span className="text-xs font-semibold text-gray-400">{offer.validTill}</span>
                </div>

                {/* Offer Title & Details */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 font-display">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{offer.description}</p>
                </div>

                {/* Terms Box */}
                <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100 text-[11px] text-gray-600 leading-normal">
                  <span className="font-bold text-gray-800">Terms: </span>
                  {offer.terms}
                  {offer.minOrder && (
                    <span className="block text-gray-500 mt-0.5 font-medium">
                      • Min order requirement: ₹{offer.minOrder}
                    </span>
                  )}
                </div>
              </div>

              {/* Action coupon button */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div className="font-mono text-sm font-black tracking-widest text-[#FF6B35] bg-orange-50 px-3.5 py-1.5 rounded-xl border border-orange-200">
                  {offer.code}
                </div>

                <button
                  onClick={() => handleCopyAndApply(offer)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isCurrentActive
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                      : "bg-gray-900 hover:bg-[#FF6B35] text-white shadow-sm"
                  }`}
                >
                  {isCurrentActive ? (
                    <>
                      <Check size={14} />
                      <span>Applied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Apply Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Direct link to start using promo */}
      <div className="p-6 rounded-3xl bg-orange-50/70 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-base font-bold text-gray-900">Ready to place your order?</h4>
          <p className="text-xs text-gray-500">Pick delicious dishes from top kitchens and watch your total drop.</p>
        </div>
        <Link
          to="/restaurants"
          className="px-6 py-3 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 flex items-center gap-2 transition-all"
        >
          <span>Explore Restaurants</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
