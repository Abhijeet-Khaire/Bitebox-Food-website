import React, { useState } from "react";
import { Star, X, Check, Sparkles } from "lucide-react";
import { useToast } from "../../context/ToastContext";

export function ReviewModal({ isOpen, onClose, targetName = "Order & Restaurant" }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const { showSuccess } = useToast();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    showSuccess("Feedback Submitted! ⭐", `Thank you for rating ${targetName} with ${rating} stars!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-pop">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-orange-100 relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Star size={18} className="fill-amber-500 text-amber-500" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 font-display">Rate Your Experience</h3>
              <p className="text-[11px] text-gray-400">{targetName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center text-xs"
          >
            <X size={14} />
          </button>
        </div>

        {/* Star Rating Picker */}
        <div className="flex items-center justify-center gap-2 py-3 bg-orange-50/50 rounded-2xl border border-orange-100">
          {[1, 2, 3, 4, 5].map((star) => {
            const isFilled = (hoverRating || rating) >= star;
            return (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="p-1 text-2xl transition-transform hover:scale-125 focus:outline-none"
              >
                <Star
                  size={28}
                  className={
                    isFilled
                      ? "fill-amber-400 text-amber-400 drop-shadow-sm"
                      : "text-gray-300"
                  }
                />
              </button>
            );
          })}
        </div>

        {/* Text review */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            rows={3}
            placeholder="Share what you loved about the food taste, packaging, or delivery speed..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="w-full p-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#FF6B35] hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Check size={14} />
            <span>Submit Star Review</span>
          </button>
        </form>
      </div>
    </div>
  );
}
