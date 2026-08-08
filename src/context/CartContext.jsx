import React, { createContext, useContext, useState, useEffect } from "react";
import { offers } from "../data/offers";
import { calculateBill } from "../utils/formatters";
import { soundEffects } from "../utils/soundEffects";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("bitebox_cart_items");
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem("bitebox_applied_coupon");
    return saved ? JSON.parse(saved) : null;
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const { showCartToast, showSuccess, showError, showInfo } = useToast();

  useEffect(() => {
    localStorage.setItem("bitebox_cart_items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("bitebox_applied_coupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("bitebox_applied_coupon");
    }
  }, [appliedCoupon]);

  // Generate unique item identifier based on food ID + customization params
  const generateCartItemId = (foodId, customization = {}) => {
    const size = customization.selectedSizeObj?.name || "defSize";
    const crust = customization.selectedCrustObj?.name || "defCrust";
    const toppings = (customization.selectedToppingsList || [])
      .map((t) => t.name)
      .sort()
      .join("|");
    return `${foodId}__${size}__${crust}__${toppings}`;
  };

  const addItem = (food, customization = {}, quantity = 1) => {
    const cartItemId = generateCartItemId(food.id, customization);

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      const newItem = {
        cartItemId,
        foodId: food.id,
        restaurantId: food.restaurantId,
        restaurantName: food.restaurantName,
        name: food.name,
        price: food.price,
        image: food.image,
        isVeg: food.isVeg,
        selectedSizeObj: customization.selectedSizeObj || null,
        selectedCrustObj: customization.selectedCrustObj || null,
        selectedToppingsList: customization.selectedToppingsList || [],
        quantity: quantity,
      };

      return [...prev, newItem];
    });

    soundEffects.playBubbleChime();
    showCartToast(food.name, quantity);
  };

  const removeItem = (cartItemId) => {
    setItems((prev) => {
      const target = prev.find((item) => item.cartItemId === cartItemId);
      if (target) {
        showInfo("Item removed", `${target.name} removed from your cart.`);
      }
      return prev.filter((item) => item.cartItemId !== cartItemId);
    });
  };

  const increaseQuantity = (cartItemId) => {
    soundEffects.playBubbleChime();
    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (cartItemId) => {
    setItems((prev) => {
      const target = prev.find((item) => item.cartItemId === cartItemId);
      if (target && target.quantity <= 1) {
        return prev.filter((item) => item.cartItemId !== cartItemId);
      }
      return prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (codeStr) => {
    if (!codeStr || !codeStr.trim()) {
      showError("Invalid Code", "Please enter a valid coupon code.");
      return false;
    }
    const cleanCode = codeStr.trim().toUpperCase();
    const foundOffer = offers.find((o) => o.code.toUpperCase() === cleanCode);

    if (!foundOffer) {
      showError("Invalid Coupon", `Coupon code "${cleanCode}" does not exist.`);
      return false;
    }

    const { itemTotal } = calculateBill({ items, coupon: null });
    if (foundOffer.minOrder && itemTotal < foundOffer.minOrder) {
      showError(
        "Minimum Order Not Met",
        `Add items worth ₹${foundOffer.minOrder - itemTotal} more to apply ${foundOffer.code}.`
      );
      return false;
    }

    setAppliedCoupon(foundOffer);
    soundEffects.playRewardChime();
    showSuccess("Promo Code Applied! 🎉", `Saved with ${foundOffer.code} on this order.`);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showInfo("Coupon removed", "Coupon discount has been removed.");
  };

  const getCartCount = () => {
    return items.reduce((acc, item) => acc + (item.quantity || 0), 0);
  };

  const getBillDetails = () => {
    return calculateBill({ items, coupon: appliedCoupon });
  };

  const getItemQuantity = (foodId) => {
    return items
      .filter((i) => i.foodId === foodId)
      .reduce((sum, i) => sum + i.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        getCartCount,
        getBillDetails,
        getItemQuantity,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
