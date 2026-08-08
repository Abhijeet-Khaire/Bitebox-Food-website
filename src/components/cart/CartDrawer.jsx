import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { VegBadge } from "../common/Badge";
import { formatCurrency } from "../../utils/formatters";
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export function CartDrawer() {
  const {
    items,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    getBillDetails,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  if (!isCartDrawerOpen) return null;

  const { itemTotal, discount, deliveryFee, grandTotal } = getBillDetails();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-pop"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-slide-in border-l border-gray-100">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-orange-100 text-[#FF6B35] flex items-center justify-center font-bold">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 font-display">Your Food Basket</h3>
                <span className="text-xs text-gray-400 font-medium">
                  {items.length} item(s) selected
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs font-bold text-red-500 hover:text-red-700 px-2 py-1"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors"
                aria-label="Close cart"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-orange-50 text-[#FF6B35] flex items-center justify-center mx-auto text-2xl">
                  🛒
                </div>
                <h4 className="text-sm font-bold text-gray-800">Your basket is empty</h4>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  Add some delicious hot dishes from our partner restaurants to get started!
                </p>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate("/restaurants");
                  }}
                  className="mt-2 px-4 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-bold shadow-sm"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              items.map((item) => {
                const sizeExtra = item.selectedSizeObj?.price || 0;
                const crustExtra = item.selectedCrustObj?.price || 0;
                const toppingsExtra = (item.selectedToppingsList || []).reduce(
                  (acc, t) => acc + (t.price || 0),
                  0
                );
                const unitPrice = item.price + sizeExtra + crustExtra + toppingsExtra;

                return (
                  <div
                    key={item.cartItemId}
                    className="p-3.5 rounded-2xl bg-gray-50/70 border border-gray-100 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <VegBadge isVeg={item.isVeg} size="sm" />
                        <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                      </div>
                      <span className="text-xs font-black text-gray-900">
                        {formatCurrency(unitPrice * item.quantity)}
                      </span>
                    </div>

                    {/* Customization labels */}
                    {(item.selectedSizeObj || item.selectedCrustObj || item.selectedToppingsList?.length > 0) && (
                      <div className="flex flex-wrap gap-1 text-[10px] text-gray-500 font-medium">
                        {item.selectedSizeObj && <span>• {item.selectedSizeObj.name}</span>}
                        {item.selectedCrustObj && <span>• {item.selectedCrustObj.name}</span>}
                        {item.selectedToppingsList?.map((t) => (
                          <span key={t.name}>• +{t.name}</span>
                        ))}
                      </div>
                    )}

                    {/* Qty controls & delete */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => removeItem(item.cartItemId)}
                        className="text-[11px] text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                      >
                        <Trash2 size={12} />
                        <span>Remove</span>
                      </button>

                      <div className="flex items-center bg-white border border-gray-200 rounded-xl p-0.5 shadow-2xs">
                        <button
                          onClick={() => decreaseQuantity(item.cartItemId)}
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => increaseQuantity(item.cartItemId)}
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout button */}
          {items.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-gray-50/70 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(itemTotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount</span>
                    <span>- {formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total Amount</span>
                  <span className="text-base font-black text-[#FF6B35]">
                    {formatCurrency(grandTotal)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate("/cart");
                  }}
                  className="py-3 rounded-2xl bg-white border border-gray-200 hover:border-orange-200 text-gray-800 text-xs font-bold transition-all text-center"
                >
                  View Full Cart
                </button>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate("/checkout");
                  }}
                  className="py-3 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20 flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Checkout</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
