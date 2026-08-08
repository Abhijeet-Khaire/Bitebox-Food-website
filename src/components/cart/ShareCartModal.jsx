import React, { useState } from "react";
import { Users, Copy, Check, X, Share2, Sparkles } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";

export function ShareCartModal({ isOpen, onClose, grandTotal = 0 }) {
  const [splitCount, setSplitCount] = useState(2);
  const [copied, setCopied] = useState(false);
  const { showSuccess } = useToast();

  if (!isOpen) return null;

  const perPersonAmount = grandTotal > 0 ? (grandTotal / splitCount).toFixed(2) : 0;
  const shareableUrl = `${window.location.origin}/cart?shared=BB-${Math.floor(1000 + Math.random() * 9000)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    showSuccess("Link Copied!", "Share with your roommates & friends to split the bill!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-pop">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-orange-100 relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-orange-100 text-[#FF6B35] flex items-center justify-center">
              <Users size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 font-display">Split Bill with Friends</h3>
              <p className="text-[11px] text-gray-400">Order together & divide payment</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center text-xs"
          >
            <X size={14} />
          </button>
        </div>

        {/* Split count picker */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-gray-700">How many people are ordering?</span>
          <div className="grid grid-cols-4 gap-2">
            {[2, 3, 4, 5].map((count) => (
              <button
                key={count}
                onClick={() => setSplitCount(count)}
                className={`py-2.5 rounded-2xl font-bold text-xs transition-all ${
                  splitCount === count
                    ? "bg-[#FF6B35] text-white shadow-md shadow-orange-500/20 scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-orange-50"
                }`}
              >
                {count} Friends
              </button>
            ))}
          </div>
        </div>

        {/* Per person calculation box */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200/60 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              Per Person Amount
            </span>
            <h4 className="text-2xl font-black text-[#FF6B35] font-display">
              {formatCurrency(perPersonAmount)}
            </h4>
          </div>
          <span className="text-xs text-gray-500 font-medium">
            Total {formatCurrency(grandTotal)} ÷ {splitCount}
          </span>
        </div>

        {/* Shareable Link Bar */}
        <div className="space-y-1.5">
          <span className="text-xs font-bold text-gray-700">Group Cart Invite Link</span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareableUrl}
              className="flex-1 px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-mono text-gray-600 focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-[#FF6B35] text-white text-xs font-bold transition-all flex items-center gap-1 shadow-sm shrink-0"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
