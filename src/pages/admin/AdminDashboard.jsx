import React, { useState } from "react";
import { Link } from "react-router-dom";
import { restaurants } from "../../data/restaurants";
import { foods } from "../../data/foods";
import { sampleOrders } from "../../data/sampleOrders";
import { formatCurrency } from "../../utils/formatters";
import {
  TrendingUp,
  ShoppingBag,
  Store,
  Users,
  DollarSign,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export function AdminDashboard() {
  const [orders] = useState(() => {
    const raw = localStorage.getItem("bitebox_orders_history");
    return raw ? JSON.parse(raw) : sampleOrders;
  });

  const stats = [
    {
      title: "Total Revenue",
      value: "₹4,82,500",
      change: "+18.4%",
      icon: DollarSign,
      color: "bg-emerald-500 text-white",
    },
    {
      title: "Active Orders",
      value: orders.length,
      change: "+12.2%",
      icon: ShoppingBag,
      color: "bg-[#FF6B35] text-white",
    },
    {
      title: "Partner Kitchens",
      value: restaurants.length,
      change: "+4 new",
      icon: Store,
      color: "bg-amber-500 text-white",
    },
    {
      title: "Active Foodies",
      value: "1,240",
      change: "+24.8%",
      icon: Users,
      color: "bg-purple-500 text-white",
    },
  ];

  // Weekly simulated revenue breakdown for chart
  const weeklyRevenue = [
    { day: "Mon", amount: 48000, height: "60%" },
    { day: "Tue", amount: 52000, height: "65%" },
    { day: "Wed", amount: 61000, height: "76%" },
    { day: "Thu", amount: 58000, height: "72%" },
    { day: "Fri", amount: 84000, height: "95%" },
    { day: "Sat", amount: 92000, height: "100%" },
    { day: "Sun", amount: 88000, height: "92%" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
            Business Analytics & Operations
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time delivery performance metrics across Maharashtra hubs
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Cloud Sync Active
          </span>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              className="p-5 rounded-3xl bg-white border border-gray-100 shadow-sm flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {s.title}
                </span>
                <h3 className="text-2xl font-black text-gray-900 font-display">{s.value}</h3>
                <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-0.5">
                  <TrendingUp size={12} /> {s.change} this week
                </span>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold shadow-md ${s.color}`}
              >
                <Icon size={22} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart Widget */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display">
              Weekly Revenue Trends (₹)
            </h3>
            <p className="text-xs text-gray-400">Peak order spikes during weekend dinner hours</p>
          </div>
          <span className="text-xs font-bold text-[#FF6B35] font-mono">₹4,83,000 / week</span>
        </div>

        {/* Lightweight Bar Chart */}
        <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-gray-100">
          {weeklyRevenue.map((bar) => (
            <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
              <div className="opacity-0 group-hover:opacity-100 text-[10px] font-mono font-bold text-gray-600 transition-opacity">
                ₹{(bar.amount / 1000).toFixed(0)}k
              </div>
              <div
                style={{ height: bar.height }}
                className="w-full max-w-[48px] rounded-2xl bg-gradient-to-t from-[#FF6B35] to-amber-400 group-hover:from-orange-600 group-hover:to-amber-500 shadow-md transition-all group-hover:scale-105"
              />
              <span className="text-xs font-bold text-gray-600">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders in Admin */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 font-display">
            Recent Live Customer Orders
          </h3>
          <Link to="/admin/orders" className="text-xs font-bold text-[#FF6B35] hover:underline">
            Manage all orders &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Restaurant</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="py-3 font-mono font-bold text-gray-900">#{order.id}</td>
                  <td className="py-3 font-semibold text-gray-800">
                    {order.deliveryAddress?.fullName || "Abhijeet Khaire"}
                  </td>
                  <td className="py-3 text-gray-600">{order.restaurantName}</td>
                  <td className="py-3 font-bold text-gray-900">
                    {formatCurrency(order.grandTotal)}
                  </td>
                  <td className="py-3 text-gray-500 font-mono text-[11px]">
                    {order.paymentMethod?.split("(")[0]}
                  </td>
                  <td className="py-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {order.status || "Completed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
