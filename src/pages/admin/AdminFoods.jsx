import React, { useState } from "react";
import { foods as initialFoods } from "../../data/foods";
import { useToast } from "../../context/ToastContext";
import { VegBadge } from "../../components/common/Badge";
import { formatCurrency } from "../../utils/formatters";
import { Plus, Trash2, Edit, Search } from "lucide-react";

export function AdminFoods() {
  const [foodsList, setFoodsList] = useState(initialFoods);
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { showSuccess, showInfo } = useToast();

  const [newDish, setNewDish] = useState({
    name: "",
    category: "pizza",
    price: 249,
    isVeg: true,
    isBestseller: false,
    restaurantName: "Pizza Craft",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    description: "Freshly prepared with authentic ingredients and herb seasoning.",
  });

  const handleDelete = (id, name) => {
    setFoodsList((prev) => prev.filter((f) => f.id !== id));
    showInfo("Dish Removed", `${name} removed from food menu.`);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newDish.name) return;
    const added = {
      ...newDish,
      id: "food-" + Date.now(),
      rating: 4.8,
      reviewsCount: 1,
    };
    setFoodsList([added, ...foodsList]);
    showSuccess("Dish Added! 🎉", `${newDish.name} is now on the menu.`);
    setIsAddOpen(false);
    setNewDish({
      name: "",
      category: "pizza",
      price: 249,
      isVeg: true,
      isBestseller: false,
      restaurantName: "Pizza Craft",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
      description: "Freshly prepared with authentic ingredients and herb seasoning.",
    });
  };

  const filtered = foodsList.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.category.toLowerCase().includes(search.toLowerCase()) ||
      (f.restaurantName && f.restaurantName.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
            Food Catalog Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage 50+ menu items, adjust prices, and toggle bestseller badges
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add New Dish</span>
        </button>
      </div>

      {/* Add Dish Form */}
      {isAddOpen && (
        <form
          onSubmit={handleAddSubmit}
          className="p-6 rounded-3xl bg-white border border-orange-200 shadow-md space-y-4 animate-pop"
        >
          <h3 className="text-sm font-bold text-gray-900">New Food Dish Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Dish Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Tandoori Paneer Roll"
                value={newDish.name}
                onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Category *</label>
              <select
                value={newDish.category}
                onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              >
                <option value="pizza">Pizza</option>
                <option value="burgers">Burgers</option>
                <option value="indian">Indian</option>
                <option value="chinese">Chinese</option>
                <option value="chicken">Chicken</option>
                <option value="desserts">Desserts</option>
                <option value="drinks">Drinks</option>
                <option value="healthy">Healthy</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Base Price (₹) *</label>
              <input
                type="number"
                required
                value={newDish.price}
                onChange={(e) => setNewDish({ ...newDish, price: +e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-xs font-bold text-gray-700 block mb-1">Description</label>
              <input
                type="text"
                value={newDish.description}
                onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs"
              />
            </div>
            <div className="flex items-center gap-4 pt-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newDish.isVeg}
                  onChange={(e) => setNewDish({ ...newDish, isVeg: e.target.checked })}
                  className="rounded text-[#FF6B35]"
                />
                <span>Vegetarian</span>
              </label>
              <label className="flex items-center gap-1.5 text-xs font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newDish.isBestseller}
                  onChange={(e) => setNewDish({ ...newDish, isBestseller: e.target.checked })}
                  className="rounded text-[#FF6B35]"
                />
                <span>Bestseller Badge</span>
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
              Save Dish
            </button>
          </div>
        </form>
      )}

      {/* Filter search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Filter foods..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-3 py-2 rounded-xl bg-white border border-gray-200 text-xs"
        />
      </div>

      {/* Foods Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Dish</th>
                <th className="p-4">Category</th>
                <th className="p-4">Outlet</th>
                <th className="p-4">Price</th>
                <th className="p-4">Diet</th>
                <th className="p-4">Rating</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((f) => (
                <tr key={f.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={f.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"}
                      alt={f.name}
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"; }}
                      className="w-10 h-10 rounded-xl object-cover border border-gray-100"
                    />
                    <div>
                      <span className="font-bold text-gray-900 block">{f.name}</span>
                      {f.isBestseller && (
                        <span className="text-[9px] font-bold text-amber-600 uppercase">
                          ★ Bestseller
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 uppercase text-[10px] font-bold text-gray-500">{f.category}</td>
                  <td className="p-4 text-gray-600 truncate max-w-xs">{f.restaurantName}</td>
                  <td className="p-4 font-black text-gray-900">{formatCurrency(f.price)}</td>
                  <td className="p-4">
                    <VegBadge isVeg={f.isVeg} size="sm" />
                  </td>
                  <td className="p-4 font-bold text-amber-600">{f.rating} ⭐</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(f.id, f.name)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete dish"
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
