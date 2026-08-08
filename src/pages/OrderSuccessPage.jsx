import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { CheckCircle2, ArrowRight, ShoppingBag, Clock } from "lucide-react";

export function OrderSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId || "BB-98214";

  useEffect(() => {
    try {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
      });
    } catch (e) {}
  }, []);

  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6 animate-pop">
      <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
        <CheckCircle2 size={44} />
      </div>

      <div className="space-y-2">
        <span className="px-3 py-1 rounded-full bg-orange-100 text-[#FF6B35] text-xs font-black uppercase tracking-wider">
          Order Confirmed
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 font-display">
          Thank you for your order!
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
          Your order <span className="font-mono font-bold text-gray-900">#{orderId}</span> has been sent to the kitchen and is being cooked fresh.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
        <Link
          to={`/orders/${orderId}`}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-amber-600 hover:opacity-95 text-white font-bold text-xs shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
        >
          <span>Track Live Order</span>
          <ArrowRight size={16} />
        </Link>
        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white border border-gray-200 text-gray-800 font-bold text-xs shadow-sm hover:bg-gray-50 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
