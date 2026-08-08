import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { sampleOrders } from "../data/sampleOrders";
import { formatCurrency } from "../utils/formatters";
import confetti from "canvas-confetti";
import {
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Lock,
} from "lucide-react";

export function CheckoutPage() {
  const { items, appliedCoupon, getBillDetails, clearCart } = useCart();
  const { user, addAddress } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Review
  const [isProcessing, setIsProcessing] = useState(false);

  // Address Form State
  const defaultAddr = user?.addresses?.[0] || {};
  const [addressForm, setAddressForm] = useState({
    fullName: defaultAddr.fullName || user?.name || "Abhijeet Khaire",
    phone: defaultAddr.phone || user?.phone || "+91 98765 43210",
    house: defaultAddr.house || "Flat 402, Sunshine Heights",
    street: defaultAddr.street || "Lane 5, Koregaon Park",
    city: defaultAddr.city || "Pune",
    state: defaultAddr.state || "Maharashtra",
    pinCode: defaultAddr.pinCode || "411001",
  });

  // Payment method selection: 'card', 'upi', 'cod'
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("bitebox@okhdfcbank");
  const [cardNumber, setCardNumber] = useState("4532 8899 4421 1029");
  const [cardExpiry, setCardExpiry] = useState("12/29");
  const [cardCvv, setCardCvv] = useState("782");

  const { itemTotal, discount, deliveryFee, taxes, grandTotal } = getBillDetails();

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.house || !addressForm.pinCode) {
      showError("Incomplete Address", "Please fill in all required address fields.");
      return;
    }
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    // Simulate payment authorization delay
    setTimeout(() => {
      const orderId = `BB-${Math.floor(10000 + Math.random() * 90000)}`;

      const newOrder = {
        id: orderId,
        restaurantId: items[0]?.restaurantId || "rest-1",
        restaurantName: items[0]?.restaurantName || "Spice Route",
        restaurantImage: items[0]?.image,
        restaurantArea: `${addressForm.street}, ${addressForm.city}`,
        date: "Just Now",
        timestamp: Date.now(),
        status: "Order Placed",
        statusStep: 1,
        items: items,
        itemTotal,
        deliveryFee,
        taxes,
        discount,
        couponCode: appliedCoupon?.code || null,
        grandTotal,
        paymentMethod:
          paymentMethod === "upi"
            ? `UPI (${upiId})`
            : paymentMethod === "card"
            ? `Card (•••• ${cardNumber.slice(-4)})`
            : "Cash on Delivery",
        deliveryAddress: addressForm,
        deliveryPartner: {
          name: "Ramesh Pawar",
          phone: "+91 98220 99881",
          rating: 4.9,
          vehicle: "Honda Activa 6G (MH 12 BB 8899)",
        },
        estimatedDeliveryMinutes: 28,
      };

      // Save to localStorage sampleOrders
      const existing = localStorage.getItem("bitebox_orders_history");
      const orderList = existing ? JSON.parse(existing) : sampleOrders;
      localStorage.setItem("bitebox_orders_history", JSON.stringify([newOrder, ...orderList]));

      // Trigger Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#FF6B35", "#22C55E", "#FFA500", "#FF4500"],
        });
      } catch (err) {
        // fallback gracefully
      }

      showSuccess("Order Placed Successfully! 🎉", `Order #${orderId} has been sent to the kitchen.`);
      clearCart();
      setIsProcessing(false);

      navigate(`/orders/${orderId}`, { state: { order: newOrder, isNew: true } });
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Step Indicator */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className="grid grid-cols-3 gap-2 text-center relative">
          {[
            { num: 1, title: "Delivery Address", icon: MapPin },
            { num: 2, title: "Payment", icon: CreditCard },
            { num: 3, title: "Review & Order", icon: CheckCircle2 },
          ].map((s) => {
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;
            const Icon = s.icon;

            return (
              <div key={s.num} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
                    isCompleted
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/25"
                      : isCurrent
                      ? "bg-[#FF6B35] text-white shadow-md shadow-orange-500/25 scale-110"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span
                  className={`text-[11px] sm:text-xs font-bold ${
                    isCurrent ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Address Form */}
      {step === 1 && (
        <form
          onSubmit={handleAddressSubmit}
          className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6 animate-pop"
        >
          <div>
            <h2 className="text-xl font-bold text-gray-900 font-display">
              Step 1: Delivery Address
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Enter your exact delivery address for prompt arrival
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={addressForm.fullName}
                onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Phone Number *</label>
              <input
                type="text"
                required
                value={addressForm.phone}
                onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-gray-700 block mb-1">
                House / Flat / Floor / Building *
              </label>
              <input
                type="text"
                required
                value={addressForm.house}
                onChange={(e) => setAddressForm({ ...addressForm, house: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-gray-700 block mb-1">
                Street / Locality / Landmark *
              </label>
              <input
                type="text"
                required
                value={addressForm.street}
                onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">City *</label>
              <input
                type="text"
                required
                value={addressForm.city}
                onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={addressForm.state}
                  onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">PIN Code *</label>
                <input
                  type="text"
                  required
                  value={addressForm.pinCode}
                  onChange={(e) => setAddressForm({ ...addressForm, pinCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3.5 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-500/25 flex items-center gap-2 transition-all"
            >
              <span>Continue to Payment</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: Payment Options */}
      {step === 2 && (
        <form
          onSubmit={handlePaymentSubmit}
          className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6 animate-pop"
        >
          <div>
            <h2 className="text-xl font-bold text-gray-900 font-display">
              Step 2: Choose Payment Method
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Select your preferred mode of payment (Demonstration sandbox active)
            </p>
          </div>

          <div className="space-y-3">
            {/* UPI Option */}
            <label
              onClick={() => setPaymentMethod("upi")}
              className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "upi"
                  ? "bg-orange-50/70 border-[#FF6B35] ring-1 ring-[#FF6B35]"
                  : "bg-white border-gray-200 hover:border-orange-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF6B35] flex items-center justify-center shrink-0">
                  <Smartphone size={20} />
                </div>
                <div>
                  <span className="text-sm font-bold text-gray-900 block">UPI Instant Payment</span>
                  <span className="text-xs text-gray-500 block">
                    Google Pay, PhonePe, Paytm, BHIM UPI
                  </span>
                  {paymentMethod === "upi" && (
                    <div className="mt-3">
                      <input
                        type="text"
                        placeholder="Enter your UPI ID"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-xs font-mono w-full sm:w-72 focus:outline-none focus:ring-1 focus:ring-[#FF6B35]"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "upi" ? "border-[#FF6B35] bg-[#FF6B35]" : "border-gray-300"
                }`}
              >
                {paymentMethod === "upi" && <span className="w-2 h-2 rounded-full bg-white" />}
              </div>
            </label>

            {/* Card Option */}
            <label
              onClick={() => setPaymentMethod("card")}
              className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "card"
                  ? "bg-orange-50/70 border-[#FF6B35] ring-1 ring-[#FF6B35]"
                  : "bg-white border-gray-200 hover:border-orange-200"
              }`}
            >
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <CreditCard size={20} />
                </div>
                <div className="flex-1">
                  <span className="text-sm font-bold text-gray-900 block">Credit / Debit Card</span>
                  <span className="text-xs text-gray-500 block">Visa, Mastercard, RuPay, Amex</span>
                  {paymentMethod === "card" && (
                    <div className="mt-3 space-y-2 max-w-sm">
                      <input
                        type="text"
                        placeholder="Card Number"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-xs font-mono focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-xs font-mono"
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-xs font-mono"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "card" ? "border-[#FF6B35] bg-[#FF6B35]" : "border-gray-300"
                }`}
              >
                {paymentMethod === "card" && <span className="w-2 h-2 rounded-full bg-white" />}
              </div>
            </label>

            {/* COD Option */}
            <label
              onClick={() => setPaymentMethod("cod")}
              className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                paymentMethod === "cod"
                  ? "bg-orange-50/70 border-[#FF6B35] ring-1 ring-[#FF6B35]"
                  : "bg-white border-gray-200 hover:border-orange-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Banknote size={20} />
                </div>
                <div>
                  <span className="text-sm font-bold text-gray-900 block">Cash on Delivery</span>
                  <span className="text-xs text-gray-500 block">
                    Pay with cash or QR code when your food arrives
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "cod" ? "border-[#FF6B35] bg-[#FF6B35]" : "border-gray-300"
                }`}
              >
                {paymentMethod === "cod" && <span className="w-2 h-2 rounded-full bg-white" />}
              </div>
            </label>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-800 flex items-center gap-1"
            >
              <ArrowLeft size={14} />
              <span>Back to Address</span>
            </button>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-500/25 flex items-center gap-2 transition-all"
            >
              <span>Review Order</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: Order Review & Place Order */}
      {step === 3 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6 animate-pop">
          <div>
            <h2 className="text-xl font-bold text-gray-900 font-display">
              Step 3: Review & Confirm
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Verify your order items, delivery destination, and billing summary
            </p>
          </div>

          {/* Address & Payment summary badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Delivery Address</span>
              <h4 className="text-xs font-bold text-gray-900">{addressForm.fullName}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {addressForm.house}, {addressForm.street}, {addressForm.city} - {addressForm.pinCode}
              </p>
              <p className="text-[11px] text-gray-500 font-medium">📞 {addressForm.phone}</p>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Payment Mode</span>
              <h4 className="text-xs font-bold text-gray-900 uppercase">
                {paymentMethod === "upi"
                  ? `UPI (${upiId})`
                  : paymentMethod === "card"
                  ? "Card (•••• 1029)"
                  : "Cash on Delivery"}
              </h4>
              <p className="text-xs text-emerald-600 font-semibold">
                ✓ Verified demonstration sandbox
              </p>
            </div>
          </div>

          {/* Items summary */}
          <div className="border-t border-gray-100 pt-4 space-y-3">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Selected Dishes ({items.length})
            </h4>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#FF6B35]">{item.quantity}x</span>
                    <span className="font-semibold text-gray-900">{item.name}</span>
                    {item.selectedSizeObj && (
                      <span className="text-[10px] text-gray-400">({item.selectedSizeObj.name})</span>
                    )}
                  </div>
                  <span className="font-bold text-gray-900">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bill summary */}
          <div className="border-t border-dashed border-gray-200 pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Item Total</span>
              <span className="font-semibold">{formatCurrency(itemTotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Coupon Discount ({appliedCoupon?.code})</span>
                <span>- {formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>GST & Taxes (5%)</span>
              <span>{formatCurrency(taxes)}</span>
            </div>
            <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-200">
              <span>Grand Total</span>
              <span className="text-xl font-black text-[#FF6B35] font-display">
                {formatCurrency(grandTotal)}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-800 flex items-center gap-1"
            >
              <ArrowLeft size={14} />
              <span>Change Payment</span>
            </button>

            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 hover:opacity-95 text-white font-black text-sm shadow-xl shadow-orange-500/25 flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              <Lock size={16} />
              <span>
                {isProcessing
                  ? "Authorizing & Sending to Kitchen..."
                  : `Pay & Place Order — ${formatCurrency(grandTotal)}`}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
