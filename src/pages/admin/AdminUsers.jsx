import React from "react";
import { Users, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

export function AdminUsers() {
  const usersList = [
    {
      id: "usr_99812",
      name: "Abhijeet Khaire",
      email: "abhijeet@example.com",
      phone: "+91 98765 43210",
      city: "Pune",
      ordersCount: 5,
      role: "Admin & Foodie",
      spent: "₹4,820",
    },
    {
      id: "usr_99813",
      name: "Pooja Deshmukh",
      email: "pooja.d@example.com",
      phone: "+91 98231 44552",
      city: "Mumbai",
      ordersCount: 12,
      role: "Gourmet VIP",
      spent: "₹14,200",
    },
    {
      id: "usr_99814",
      name: "Rohan Kulkarni",
      email: "rohan.k@example.com",
      phone: "+91 97654 11223",
      city: "Kolhapur",
      ordersCount: 8,
      role: "Customer",
      spent: "₹7,650",
    },
    {
      id: "usr_99815",
      name: "Sneha Patil",
      email: "sneha.patil@example.com",
      phone: "+91 99887 22334",
      city: "Nashik",
      ordersCount: 3,
      role: "Customer",
      spent: "₹2,100",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-display">
          Customer & User Database
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Directory of registered food lovers across Maharashtra with order frequency
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Contact</th>
                <th className="p-4">City</th>
                <th className="p-4">Role</th>
                <th className="p-4">Orders</th>
                <th className="p-4 text-right">Lifetime Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {usersList.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="p-4">
                    <span className="font-bold text-gray-900 block">{u.name}</span>
                    <span className="text-[10px] font-mono text-gray-400">#{u.id}</span>
                  </td>
                  <td className="p-4 text-gray-600">
                    <p>{u.email}</p>
                    <p className="text-[11px] text-gray-400">{u.phone}</p>
                  </td>
                  <td className="p-4 font-semibold text-gray-800">{u.city}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-[#FF6B35]">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-gray-900">{u.ordersCount} orders</td>
                  <td className="p-4 text-right font-black text-emerald-600">{u.spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
