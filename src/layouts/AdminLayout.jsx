import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  ShoppingBag,
  Users,
  ArrowLeft,
  Shield,
} from "lucide-react";

export function AdminLayout() {
  const location = useLocation();

  const links = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Restaurants", path: "/admin/restaurants", icon: Store },
    { label: "Food Items", path: "/admin/foods", icon: UtensilsCrossed },
    { label: "Orders Manager", path: "/admin/orders", icon: ShoppingBag },
    { label: "Users Database", path: "/admin/users", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 text-white p-5 flex flex-col justify-between shrink-0 border-r border-gray-800">
        <div className="space-y-6">
          {/* Admin Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FF6B35] text-white flex items-center justify-center font-bold text-xl shadow-md shadow-orange-500/20">
              🍔
            </div>
            <div>
              <h2 className="text-base font-bold font-display text-white flex items-center gap-1.5">
                BiteBox <span className="text-[10px] bg-amber-500 text-black px-1.5 py-0.2 rounded font-mono font-bold">ADMIN</span>
              </h2>
              <p className="text-[11px] text-gray-400">Operations Portal</p>
            </div>
          </div>

          {/* Nav items */}
          <nav className="space-y-1">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#FF6B35] text-white shadow-md shadow-orange-500/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={16} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Back to Client store button */}
        <div className="pt-6 border-t border-white/10 mt-6">
          <Link
            to="/"
            className="w-full py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Food App</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
