import React, { useState, useMemo } from "react";
import { X, Plus, Minus, Check, Sparkles } from "lucide-react";
import { VegBadge } from "../common/Badge";
import { formatCurrency } from "../../utils/formatters";

export function FoodCustomizationModal({ food, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !food) return null;

  const options = food.customizationOptions || {};
  const sizes = options.sizes || [{ name: "Regular", price: 0 }];
  const crusts = options.crusts || [];
  const toppings = options.toppings || [];

  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedCrust, setSelectedCrust] = useState(
    crusts.find((c) => c.default) || crusts[0] || null
  );
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const toggleTopping = (topping) => {
    setSelectedToppings((prev) => {
      const exists = prev.some((t) => t.name === topping.name);
      if (exists) {
        return prev.filter((t) => t.name !== topping.name);
      } else {
        return [...prev, topping];
      }
    });
  };

  const calculatedUnitPrice = useMemo(() => {
    const base = food.price || 0;
    const sizeExtra = selectedSize?.price || 0;
    const crustExtra = selectedCrust?.price || 0;
    const toppingsExtra = selectedToppings.reduce((acc, t) => acc + (t.price || 0), 0);
    return base + sizeExtra + crustExtra + toppingsExtra;
  }, [food.price, selectedSize, selectedCrust, selectedToppings]);

  const totalCalculated = calculatedUnitPrice * quantity;

  const handleConfirm = () => {
    onAddToCart(
      food,
      {
        selectedSizeObj: selectedSize,
        selectedCrustObj: selectedCrust,
        selectedToppingsList: selectedToppings,
      },
      quantity
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-pop overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-orange-100 overflow-hidden relative my-6">
        {/* Header with image banner */}
        <div className="relative h-44 sm:h-48 w-full bg-gray-900">
          <img
            src={food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"}
            alt={food.name}
            onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"; }}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors shadow-lg"
            aria-label="Close customization"
          >
            <X size={16} />
          </button>

          {/* Food Info on banner */}
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <VegBadge isVeg={food.isVeg} size="sm" />
              <span className="text-xs font-bold text-orange-300 uppercase tracking-wider">
                {food.category}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-display">{food.name}</h3>
            <p className="text-xs text-gray-300 line-clamp-1 mt-0.5">{food.description}</p>
          </div>
        </div>

        {/* Scrollable Customization sections */}
        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Section: Size */}
          {sizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  <span>Choose Size</span>
                  <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-orange-100 text-[#FF6B35]">
                    Required
                  </span>
                </h4>
                <span className="text-xs text-gray-400">Select 1 option</span>
              </div>
              <div className="space-y-2">
                {sizes.map((size) => {
                  const isChecked = selectedSize?.name === size.name;
                  return (
                    <label
                      key={size.name}
                      onClick={() => setSelectedSize(size)}
                      className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                        isChecked
                          ? "bg-orange-50/80 border-[#FF6B35] shadow-sm ring-1 ring-[#FF6B35]"
                          : "bg-white border-gray-200 hover:border-orange-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isChecked ? "border-[#FF6B35] bg-[#FF6B35]" : "border-gray-300 bg-white"
                          }`}
                        >
                          {isChecked && <span className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-gray-800">{size.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-600">
                        {size.price > 0 ? `+${formatCurrency(size.price)}` : "Included"}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section: Crust / Style */}
          {crusts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  <span>Select Crust</span>
                  <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-orange-100 text-[#FF6B35]">
                    Required
                  </span>
                </h4>
                <span className="text-xs text-gray-400">Select 1 option</span>
              </div>
              <div className="space-y-2">
                {crusts.map((crust) => {
                  const isChecked = selectedCrust?.name === crust.name;
                  return (
                    <label
                      key={crust.name}
                      onClick={() => setSelectedCrust(crust)}
                      className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                        isChecked
                          ? "bg-orange-50/80 border-[#FF6B35] shadow-sm ring-1 ring-[#FF6B35]"
                          : "bg-white border-gray-200 hover:border-orange-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isChecked ? "border-[#FF6B35] bg-[#FF6B35]" : "border-gray-300 bg-white"
                          }`}
                        >
                          {isChecked && <span className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-gray-800">{crust.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-600">
                        {crust.price > 0 ? `+${formatCurrency(crust.price)}` : "Included"}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section: Extra Toppings / Addons */}
          {toppings.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-sm font-bold text-gray-900">Add Extra Toppings & Addons</h4>
                <span className="text-xs text-gray-400">Optional</span>
              </div>
              <div className="space-y-2">
                {toppings.map((topping) => {
                  const isChecked = selectedToppings.some((t) => t.name === topping.name);
                  return (
                    <label
                      key={topping.name}
                      onClick={() => toggleTopping(topping)}
                      className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                        isChecked
                          ? "bg-orange-50/80 border-[#FF6B35] shadow-sm"
                          : "bg-white border-gray-200 hover:border-orange-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                            isChecked
                              ? "border-[#FF6B35] bg-[#FF6B35] text-white"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check size={12} className="stroke-[3]" />}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-gray-800">
                          {topping.name}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#FF6B35]">
                        +{formatCurrency(topping.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer with Quantity selector & Dynamic Price Add Button */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-4">
          {/* Quantity selector */}
          <div className="flex items-center bg-white border border-gray-200 rounded-2xl p-1 shadow-sm">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm font-bold text-gray-900">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleConfirm}
            className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 hover:opacity-95 transition-all flex items-center justify-between group"
          >
            <span className="flex items-center gap-1.5">
              <span>Add to Cart</span>
              <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
            </span>
            <span className="font-extrabold">{formatCurrency(totalCalculated)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
