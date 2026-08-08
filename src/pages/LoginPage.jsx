import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Lock, Mail, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export function LoginPage() {
  const [email, setEmail] = useState("abhijeet@example.com");
  const [password, setPassword] = useState("••••••••");
  const { login } = useAuth();
  const { showSuccess } = useToast();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    showSuccess("Welcome Back! 🍔", "Logged in to your BiteBox account.");
    navigate("/");
  };

  const handleOneClickDemo = () => {
    login("abhijeet@example.com", "pass123");
    showSuccess("Instant Demo Access! 🚀", "Signed in as Abhijeet Khaire with pre-loaded addresses.");
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-amber-500 text-white flex items-center justify-center font-bold text-2xl mx-auto shadow-md shadow-orange-500/25">
            🍔
          </div>
          <h1 className="text-2xl font-black text-gray-900 font-display">Sign In to BiteBox</h1>
          <p className="text-xs text-gray-500">Good food. Great mood. Access your orders and saved favorites.</p>
        </div>

        {/* 1-Click Demo Button */}
        <button
          onClick={handleOneClickDemo}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 text-[#FF6B35] font-bold text-xs shadow-sm hover:border-orange-300 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
          <Sparkles size={15} />
          <span>1-Click Instant Demo Login</span>
        </button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-gray-200 w-full" />
          <span className="bg-white px-3 text-[11px] font-bold text-gray-400 uppercase">Or with credentials</span>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2"
          >
            <span>Sign In</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="text-[#FF6B35] font-bold hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
