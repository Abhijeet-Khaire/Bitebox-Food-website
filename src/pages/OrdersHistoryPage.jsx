import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sampleOrders } from "../data/sampleOrders";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency } from "../utils/formatters";
import {
  ShoppingBag,
  RotateCcw,
  Eye,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export function OrdersHistoryPage() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showSuccess } = useToast();

  const [orders] = useState(() => {
    const raw = localStorage.getItem("bitebox_orders_history");
    return raw ? JSON.parse(raw) : sampleOrders;
  });

  const handleReorder = (order) => {
    if (order.items && order.items.length > 0) {
      order.items.forEach((item) => {
        addItem(
          {
            id: item.foodId || "food-1",
            restaurantId: order.restaurantId,
            restaurantName: order.restaurantName,
            name: item.name,
            price: item.price,
            image: order.restaurantImage || "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
            isVeg: true,
          },
          {
            selectedSizeObj: item.selectedSize ? { name: item.selectedSize, price: 0 } : null,
            selectedCrustObj: item.selectedCrust ? { name: item.selectedCrust, price: 0 } : null,
            selectedToppingsList: (item.selectedToppings || []).map((t) => ({ name: t, price: 0 })),
          },
          item.quantity || 1
        );
      });

      showSuccess("Dishes Added!", `Items from order #${order.id} added to cart.`);
      navigate("/cart");
    }
  };

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-orange-100 text-[#FF6B35] flex items-center justify-center mx-auto text-3xl">
          📦
        </div>
        <h2 className="text-2xl font-bold text-gray-900 font-display">No Orders Placed Yet</h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
          Explore delicious cuisines and place your first gourmet order on BiteBox!
        </p>
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF6B35] text-white font-bold text-xs shadow-md"
        >
          <span>Explore Restaurants</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200/80 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
            Order History
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Track live deliveries, review past invoices, and reorder your favorite meals
          </p>
        </div>
        <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
          {orders.length} Past Orders
        </span>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-gray-100/90 shadow-sm hover:shadow-md transition-all space-y-5"
          >
            {/* Top Bar: Restaurant Info + Status Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={order.restaurantImage || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200"}
                  alt={order.restaurantName}
                  className="w-14 h-14 rounded-2xl object-cover border border-gray-100 shrink-0"
                />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display">
                    {order.restaurantName}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                    <span className="font-mono font-bold text-gray-700">#{order.id}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {order.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-600" />
                  <span>{order.status || "Delivered"}</span>
                </span>
              </div>
            </div>

            {/* Middle: Items summary */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Dishes Ordered
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                {(order.items || []).map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" />
                    <span className="font-bold text-gray-900">{item.quantity}x</span>
                    <span className="font-medium text-gray-800 truncate">{item.name}</span>
                    {item.selectedSize && (
                      <span className="text-[10px] text-gray-400">({item.selectedSize})</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Total + Action buttons */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-gray-400 font-medium block">Total Paid Amount</span>
                <span className="text-lg font-black text-gray-900 font-display">
                  {formatCurrency(order.grandTotal)}
                </span>
                <span className="text-[11px] text-gray-400 ml-2 font-mono">
                  ({order.paymentMethod || "UPI / Card"})
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => navigate(`/orders/${order.id}`, { state: { order } })}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Eye size={14} className="text-gray-500" />
                  <span>View Details</span>
                </button>

                <button
                  onClick={() => handleReorder(order)}
                  className="px-4 py-2 rounded-xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <RotateCcw size={14} />
                  <span>Reorder</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
