import React, { useState } from "react";
import { sampleOrders } from "../../data/sampleOrders";
import { useToast } from "../../context/ToastContext";
import { formatCurrency } from "../../utils/formatters";
import { ShoppingBag, CheckCircle2, ChevronDown, Clock, MapPin } from "lucide-react";

export function AdminOrders() {
  const [orders, setOrders] = useState(() => {
    const raw = localStorage.getItem("bitebox_orders_history");
    return raw ? JSON.parse(raw) : sampleOrders;
  });

  const { showSuccess } = useToast();

  const handleStatusChange = (orderId, newStatus, newStep) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, status: newStatus, statusStep: newStep } : o
    );
    setOrders(updated);
    localStorage.setItem("bitebox_orders_history", JSON.stringify(updated));
    showSuccess("Status Updated", `Order #${orderId} set to "${newStatus}".`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
          Live Order Status Management
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Update kitchen preparation stages and dispatch delivery partners in real-time
        </p>
      </div>

      {/* Orders Table */}
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-5 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-gray-900">#{order.id}</span>
                  <span className="text-xs text-gray-400">• {order.date}</span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 mt-0.5">
                  {order.restaurantName} &rarr; {order.deliveryAddress?.fullName || "Customer"}
                </h3>
              </div>

              {/* Status Switcher Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500">Live Stage:</span>
                <select
                  value={order.status || "Delivered"}
                  onChange={(e) => {
                    const val = e.target.value;
                    const stepMap = {
                      "Order Placed": 1,
                      "Restaurant Accepted": 2,
                      "Food Preparing": 3,
                      "Out for Delivery": 4,
                      "Delivered": 5,
                    };
                    handleStatusChange(order.id, val, stepMap[val] || 5);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-[#FF6B35] focus:outline-none cursor-pointer"
                >
                  <option value="Order Placed">1. Order Placed</option>
                  <option value="Restaurant Accepted">2. Restaurant Accepted</option>
                  <option value="Food Preparing">3. Food Preparing</option>
                  <option value="Out for Delivery">4. Out for Delivery</option>
                  <option value="Delivered">5. Delivered</option>
                </select>
              </div>
            </div>

            {/* Middle: Items & Address summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-gray-400 uppercase text-[10px]">Items</span>
                <p className="text-gray-700 font-medium">
                  {(order.items || []).map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-gray-400 uppercase text-[10px]">
                  Drop Destination
                </span>
                <p className="text-gray-600 truncate">
                  {order.deliveryAddress?.house}, {order.deliveryAddress?.street},{" "}
                  {order.deliveryAddress?.city}
                </p>
              </div>
            </div>

            {/* Total and driver */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-gray-500">
                Driver: {order.deliveryPartner?.name || "Assigned Driver"} (
                {order.deliveryPartner?.phone || "+91 98000 00000"})
              </span>
              <span className="text-base font-black text-gray-900 font-display">
                Total: {formatCurrency(order.grandTotal)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
