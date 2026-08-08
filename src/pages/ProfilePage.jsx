import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { useToast } from "../context/ToastContext";
import { sampleOrders } from "../data/sampleOrders";
import {
  User,
  MapPin,
  CreditCard,
  ShoppingBag,
  Heart,
  Shield,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export function ProfilePage() {
  const { user, logout, addAddress, deleteAddress, isAdminMode, toggleAdminMode, updateProfile } =
    useAuth();
  const { totalFavoritesCount } = useFavorites();
  const { showSuccess } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile"); // 'profile', 'addresses', 'payments'
  const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({
    tag: "Home",
    fullName: user?.name || "Abhijeet Khaire",
    phone: user?.phone || "+91 98765 43210",
    house: "",
    street: "",
    city: "Pune",
    state: "Maharashtra",
    pinCode: "411001",
  });

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newAddress.house || !newAddress.street) return;
    addAddress(newAddress);
    showSuccess("Address Saved", "New delivery address has been added to your profile.");
    setIsAddAddressOpen(false);
    setNewAddress({
      tag: "Home",
      fullName: user?.name || "Abhijeet Khaire",
      phone: user?.phone || "+91 98765 43210",
      house: "",
      street: "",
      city: "Pune",
      state: "Maharashtra",
      pinCode: "411001",
    });
  };

  const handleLogout = () => {
    logout();
    showSuccess("Logged Out", "You have been logged out successfully.");
    navigate("/");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Profile Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#171717] to-gray-900 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#FF6B35]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left z-10">
          <img
            src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"}
            alt={user.name}
            className="w-20 h-20 rounded-3xl object-cover ring-4 ring-orange-500/40 shadow-lg"
          />
          <div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black font-display text-white">{user.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FF6B35] to-amber-500 text-white text-[10px] font-black uppercase tracking-wider">
                Gourmet Member
              </span>
            </div>
            <p className="text-xs text-gray-300 mt-1">
              {user.email} • {user.phone}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">Member since {user.memberSince}</p>
          </div>
        </div>

        {/* Admin Quick Switch & Logout */}
        <div className="flex items-center gap-2 z-10">
          <Link
            to="/admin"
            className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all"
          >
            <Shield size={14} />
            <span>Admin Portal</span>
          </Link>

          <button
            onClick={handleLogout}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-red-600 text-white transition-colors"
            title="Log Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Profile Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link
          to="/orders"
          className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-orange-200 transition-all flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6B35] flex items-center justify-center">
            <ShoppingBag size={18} />
          </div>
          <div>
            <h4 className="text-lg font-black text-gray-900 font-display">5</h4>
            <span className="text-xs text-gray-500">Total Orders</span>
          </div>
        </Link>

        <Link
          to="/favorites"
          className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-rose-200 transition-all flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
            <Heart size={18} className="fill-rose-500" />
          </div>
          <div>
            <h4 className="text-lg font-black text-gray-900 font-display">{totalFavoritesCount}</h4>
            <span className="text-xs text-gray-500">Favorites</span>
          </div>
        </Link>

        <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <MapPin size={18} />
          </div>
          <div>
            <h4 className="text-lg font-black text-gray-900 font-display">
              {user.addresses?.length || 1}
            </h4>
            <span className="text-xs text-gray-500">Saved Addresses</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <CreditCard size={18} />
          </div>
          <div>
            <h4 className="text-lg font-black text-gray-900 font-display">2</h4>
            <span className="text-xs text-gray-500">Payment Modes</span>
          </div>
        </div>
      </div>

      {/* Tabs & Content */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
          {[
            { id: "profile", label: "Profile Information" },
            { id: "addresses", label: "Saved Addresses" },
            { id: "payments", label: "Payment Methods" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-[#FF6B35] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Profile Info Form */}
        {activeTab === "profile" && (
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Full Name</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => updateProfile({ name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Email Address</label>
              <input
                type="email"
                value={user.email}
                onChange={(e) => updateProfile({ email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Phone Number</label>
              <input
                type="text"
                value={user.phone}
                onChange={(e) => updateProfile({ phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold"
              />
            </div>
            <button
              onClick={() => showSuccess("Profile Updated", "Your profile details have been saved.")}
              className="px-6 py-2.5 rounded-xl bg-[#FF6B35] text-white font-bold text-xs shadow-md hover:bg-orange-600 transition-colors"
            >
              Save Profile Changes
            </button>
          </div>
        )}

        {/* Tab 2: Saved Addresses */}
        {activeTab === "addresses" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">Delivery Addresses</h3>
              <button
                onClick={() => setIsAddAddressOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-gray-900 text-white text-xs font-bold hover:bg-black transition-colors flex items-center gap-1.5"
              >
                <Plus size={14} />
                <span>Add Address</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(user.addresses || []).map((addr) => (
                <div
                  key={addr.id}
                  className="p-4 rounded-2xl border border-gray-200 bg-gray-50/70 space-y-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-orange-100 text-[#FF6B35] text-[10px] font-black uppercase">
                      {addr.tag}
                    </span>
                    <button
                      onClick={() => deleteAddress(addr.id)}
                      className="text-gray-400 hover:text-red-500 p-1 rounded-md"
                      title="Delete address"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <h4 className="text-xs font-bold text-gray-900">{addr.fullName}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {addr.house}, {addr.street}, {addr.city} - {addr.pinCode}
                  </p>
                  <p className="text-[11px] text-gray-400">📞 {addr.phone}</p>
                </div>
              ))}
            </div>

            {/* Add Address inline modal */}
            {isAddAddressOpen && (
              <form
                onSubmit={handleSaveAddress}
                className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200 space-y-3"
              >
                <h4 className="text-xs font-bold text-gray-900">New Address Details</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="House / Flat / Floor *"
                    value={newAddress.house}
                    onChange={(e) => setNewAddress({ ...newAddress, house: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Street / Area *"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#FF6B35] text-white text-xs font-bold"
                  >
                    Save Address
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddAddressOpen(false)}
                    className="px-4 py-2 rounded-xl bg-gray-200 text-gray-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Tab 3: Saved Payment Methods */}
        {activeTab === "payments" && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900">Saved Cards & UPI Handles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(user.savedPaymentMethods || []).map((pay) => (
                <div
                  key={pay.id}
                  className="p-4 rounded-2xl border border-gray-200 bg-white space-y-1 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6B35] flex items-center justify-center font-bold">
                      {pay.type === "UPI" ? "📱" : "💳"}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">{pay.title}</h4>
                      <p className="text-[11px] text-gray-500 font-mono">{pay.detail}</p>
                    </div>
                  </div>
                  {pay.isDefault && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      Default
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
