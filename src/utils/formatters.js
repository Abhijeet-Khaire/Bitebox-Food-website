export function formatCurrency(amount) {
  const numeric = typeof amount === "number" ? amount : parseFloat(amount) || 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: numeric % 1 === 0 ? 0 : 2,
  }).format(numeric);
}

export function formatRating(rating) {
  const num = typeof rating === "number" ? rating : parseFloat(rating) || 0;
  return num.toFixed(1);
}

export function formatTime(mins) {
  if (!mins) return "25-30 min";
  if (typeof mins === "string" && mins.includes("min")) return mins;
  return `${mins} min`;
}

export function calculateBill({ items = [], coupon = null, deliveryFee = 40 }) {
  const itemTotal = items.reduce((sum, item) => {
    const base = item.price || 0;
    const sizeExtra = item.selectedSizeObj?.price || 0;
    const crustExtra = item.selectedCrustObj?.price || 0;
    const toppingsExtra = (item.selectedToppingsList || []).reduce((acc, t) => acc + (t.price || 0), 0);
    const unitPrice = base + sizeExtra + crustExtra + toppingsExtra;
    return sum + unitPrice * (item.quantity || 1);
  }, 0);

  let discount = 0;
  if (coupon) {
    if (coupon.discountPercent) {
      discount = Math.min((itemTotal * coupon.discountPercent) / 100, coupon.maxDiscount || 9999);
    } else if (coupon.flatDiscount) {
      discount = coupon.flatDiscount;
    }
  }

  // Free delivery check
  const finalDeliveryFee = (coupon?.freeDelivery || itemTotal >= 499) ? 0 : (itemTotal > 0 ? deliveryFee : 0);
  const taxes = itemTotal > 0 ? +(itemTotal * 0.05).toFixed(2) : 0; // 5% GST
  const grandTotal = Math.max(0, +(itemTotal - discount + finalDeliveryFee + taxes).toFixed(2));

  return {
    itemTotal,
    discount,
    deliveryFee: finalDeliveryFee,
    taxes,
    grandTotal,
    isFreeDelivery: finalDeliveryFee === 0 && itemTotal > 0,
  };
}
