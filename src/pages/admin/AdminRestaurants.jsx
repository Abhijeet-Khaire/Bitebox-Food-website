import React, { useState } from "react";
import { restaurants as initialRestaurants } from "../../data/restaurants";
import { useToast } from "../../context/ToastContext";
import { formatCurrency } from "../../utils/formatters";
import { Plus, Trash2, Edit, Store, Search, Check, X } from "lucide-react";

export function AdminRestaurants() {
  const [restaurantsList, setRestaurantsList] = useState(initialRestaurants);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { showSuccess, showInfo } = useToast();

  const [newRest, setNewRest] = useState({
    name: "",
    cuisine: "North Indian • Mughlai",
    city: "Pune",
    priceForTwo: 500,
    deliveryTime: "25-30 min",
    rating: 4.8,
    isPureVeg: false,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
  });

  const handleDelete = (id, name) => {
    setRestaurantsList((prev) => prev.filter((r) => r.id !== id));
    showInfo("Restaurant Removed", `${name} has been deleted from the platform.`);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newRest.name) return;
    const added = {
      ...newRest,
      id: "rest-" + Date.now(),
      slug: newRest.name.toLowerCase().replace(/\s+/g, "-"),
      reviewsCount: 1,
    };
    setRestaurantsList([added, ...restaurantsList]);
    showSuccess("Restaurant Added! 🎉", `${newRest.name} is now live.`);
    setIsAddOpen(false);
    setNewRest({
      name: "",
      cuisine: "North Indian • Mughlai",
      city: "Pune",
      priceForTwo: 500,
      deliveryTime: "25-30 min",
      rating: 4.8,
      isPureVeg: false,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
            Restaurant Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Add new kitchen partners, update cuisines, and audit ratings
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add New Restaurant</span>
        </button>
      </div>

      {/* Add Restaurant Form Modal */}
      {isAddOpen && (
        <form
          onSubmit={handleAddSubmit}
          className="p-6 rounded-3xl bg-white border border-orange-200 shadow-md space-y-4 animate-pop"
        >
          <h3 className="text-sm font-bold text-gray-900">New Kitchen Partner Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Restaurant Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Royal Punjab Dhaba"
                value={newRest.name}
                onChange={(e) => setNewRest({ ...newRest, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Cuisine Specialty *</label>
              <input
                type="text"
                required
                value={newRest.cuisine}
                onChange={(e) => setNewRest({ ...newRest, cuisine: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">City Location *</label>
              <select
                value={newRest.city}
                onChange={(e) => setNewRest({ ...newRest, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              >
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Kolhapur">Kolhapur</option>
                <option value="Sangli">Sangli</option>
                <option value="Nashik">Nashik</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Price for Two (₹)</label>
              <input
                type="number"
                value={newRest.priceForTwo}
                onChange={(e) => setNewRest({ ...newRest, priceForTwo: +e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Delivery Time</label>
              <input
                type="text"
                value={newRest.deliveryTime}
                onChange={(e) => setNewRest({ ...newRest, deliveryTime: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="isPureVeg"
                checked={newRest.isPureVeg}
                onChange={(e) => setNewRest({ ...newRest, isPureVeg: e.target.checked })}
                className="rounded text-[#FF6B35]"
              />
              <label htmlFor="isPureVeg" className="text-xs font-bold text-gray-700 cursor-pointer">
                100% Pure Vegetarian
              </label>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-bold shadow-sm"
            >
              Save & Publish Outlet
            </button>
          </div>
        </form>
      )}

      {/* Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Restaurant</th>
                <th className="p-4">Location</th>
                <th className="p-4">Cuisine</th>
                <th className="p-4">Price for 2</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {restaurantsList.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={r.image}
                      alt={r.name}
                      className="w-10 h-10 rounded-xl object-cover border border-gray-100"
                    />
                    <span className="font-bold text-gray-900">{r.name}</span>
                  </td>
                  <td className="p-4 text-gray-600">{r.city} ({r.area || "City"})</td>
                  <td className="p-4 text-gray-500 max-w-xs truncate">{r.cuisine}</td>
                  <td className="p-4 font-bold text-gray-800">{formatCurrency(r.priceForTwo)}</td>
                  <td className="p-4 font-bold text-amber-600">{r.rating} ⭐</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        r.isPureVeg
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {r.isPureVeg ? "Pure Veg" : "Non-Veg"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(r.id, r.name)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete restaurant"
                    >
                      <Trash2 size={15} />
                    </button>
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
