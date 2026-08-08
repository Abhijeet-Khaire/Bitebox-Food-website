import React, { useState } from "react";
import { Link } from "react-router-dom";
import { sampleOrders } from "../../data/sampleOrders";
import { formatCurrency } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";
import {
  Bike,
  Navigation,
  MapPin,
  Phone,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Award,
} from "lucide-react";

export function DeliveryDriverApp() {
  const [orders, setOrders] = useState(() => {
    const raw = localStorage.getItem("bitebox_orders_history");
    return raw ? JSON.parse(raw) : sampleOrders;
  });

  const [activeDriverStatus, setActiveDriverStatus] = useState("Online");
  const { showSuccess, showInfo } = useToast();

  const handleAdvanceStage = (orderId, currentStep) => {
    const nextStep = Math.min(5, (currentStep || 3) + 1);
    const stepNames = {
      1: "Order Placed",
      2: "Restaurant Accepted",
      3: "Food Preparing",
      4: "Out for Delivery",
      5: "Delivered",
    };

    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, statusStep: nextStep, status: stepNames[nextStep] } : o
    );
    setOrders(updated);
    localStorage.setItem("bitebox_orders_history", JSON.stringify(updated));

    if (nextStep === 5) {
      showSuccess("Delivery Completed! 🏆", `Order #${orderId} delivered safely. Payout credited: ₹65`);
    } else {
      showInfo("Milestone Updated", `Order #${orderId} is now marked as "${stepNames[nextStep]}".`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Status Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-gray-900 to-black text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gray-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center text-2xl shadow-lg shadow-orange-500/30">
            🛵
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black font-display">Raju Shinde (Driver)</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                4.9 ⭐
              </span>
            </div>
            <p className="text-xs text-gray-400">Hero Splendor (MH-12-BB-8921) • Pune Fleet</p>
          </div>
        </div>

        {/* Online/Offline Toggle & Earnings */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-white/10 text-right">
            <span className="text-[10px] text-gray-400 block font-medium">Today's Payout</span>
            <span className="text-base font-black text-emerald-400 font-display">₹845.00</span>
          </div>

          <button
            onClick={() =>
              setActiveDriverStatus((s) => (s === "Online" ? "Offline" : "Online"))
            }
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
              activeDriverStatus === "Online"
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                : "bg-gray-800 text-gray-400"
            }`}
          >
            {activeDriverStatus === "Online" ? "● Online (Ready)" : "○ Offline"}
          </button>
        </div>
      </div>

      {/* Active Delivery Orders Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 font-display flex items-center gap-2">
            <span>Assigned Delivery Dispatches</span>
            <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6B35] text-xs font-bold">
              {orders.length} orders
            </span>
          </h3>
          <Link to="/orders" className="text-xs font-bold text-[#FF6B35] hover:underline">
            View as Customer →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orders.map((order) => {
            const step = order.statusStep || 3;
            const isCompleted = step === 5;

            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-5 border border-gray-200/80 shadow-sm space-y-4 hover:border-orange-200 transition-all"
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-gray-400 block">
                      ORDER #{order.id}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900">{order.restaurantName}</h4>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      isCompleted
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-orange-100 text-[#FF6B35]"
                    }`}
                  >
                    {order.status || "Food Preparing"}
                  </span>
                </div>

                {/* Pickup & Drop addresses */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2 text-gray-600">
                    <div className="w-4 h-4 rounded-full bg-orange-100 text-[#FF6B35] flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                      P
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 block">Pickup:</span>
                      <span className="text-gray-500">{order.restaurantArea || "Koregaon Park Kitchen"}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-gray-600">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                      D
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 block">Drop Destination:</span>
                      <span className="text-gray-500">
                        {order.deliveryAddress?.house}, {order.deliveryAddress?.city}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-gray-900">
                    Payout: <span className="text-emerald-600">₹65.00</span>
                  </span>

                  {!isCompleted ? (
                    <button
                      onClick={() => handleAdvanceStage(order.id, step)}
                      className="px-4 py-2 rounded-xl bg-[#FF6B35] hover:bg-orange-600 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all"
                    >
                      <span>
                        {step === 3
                          ? "Pick Up from Kitchen"
                          : step === 4
                          ? "Mark Delivered"
                          : "Advance Order"}
                      </span>
                      <ArrowRight size={13} />
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 size={14} />
                      <span>Delivered Successfully</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
