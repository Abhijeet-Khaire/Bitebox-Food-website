import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import {
  Heart,
  Mail,
  ShieldCheck,
  Truck,
  Sparkles,
  PhoneCall,
  Globe,
  Share2,
  Send,
  MessageSquare,
} from "lucide-react";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const { showSuccess } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      showSuccess("Subscribed! 🎉", "You'll receive exclusive 50% OFF promo codes.");
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="bg-[#171717] text-gray-300 pt-16 pb-24 md:pb-12 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Prop Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-white/10">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/20 text-[#FF6B35] flex items-center justify-center shrink-0">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Lightning Fast Delivery</h4>
              <p className="text-xs text-gray-400 mt-0.5">Under 30 mins doorstep drop from cloud kitchens</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Hygiene Certified</h4>
              <p className="text-xs text-gray-400 mt-0.5">Strict safety audits across 100+ partner restaurants</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Live Real-time Tracking</h4>
              <p className="text-xs text-gray-400 mt-0.5">Track your gourmet order from kitchen to your door</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-amber-500 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/20">
                🍔
              </div>
              <span className="text-2xl font-black text-white font-display">
                Bite<span className="text-[#FF6B35]">Box</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              BiteBox is India's premier hyper-local food discovery and ordering tech platform. Bringing culinary excellence, authentic Indian flavors, and global comfort food right to your doorstep.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#social" className="w-8 h-8 rounded-xl bg-white/10 hover:bg-[#FF6B35] text-white flex items-center justify-center transition-colors" title="Social">
                <Globe size={15} />
              </a>
              <a href="#social" className="w-8 h-8 rounded-xl bg-white/10 hover:bg-[#FF6B35] text-white flex items-center justify-center transition-colors" title="Community">
                <Share2 size={15} />
              </a>
              <a href="#social" className="w-8 h-8 rounded-xl bg-white/10 hover:bg-[#FF6B35] text-white flex items-center justify-center transition-colors" title="Updates">
                <Send size={15} />
              </a>
              <a href="#social" className="w-8 h-8 rounded-xl bg-white/10 hover:bg-[#FF6B35] text-white flex items-center justify-center transition-colors" title="Support">
                <MessageSquare size={15} />
              </a>
            </div>
          </div>

          {/* Quick Discover */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-white tracking-wider">Discover</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/restaurants" className="text-gray-400 hover:text-white transition-colors">Top Restaurants</Link></li>
              <li><Link to="/search" className="text-gray-400 hover:text-white transition-colors">Trending Dishes</Link></li>
              <li><Link to="/offers" className="text-gray-400 hover:text-white transition-colors">Special Offers</Link></li>
              <li><Link to="/favorites" className="text-gray-400 hover:text-white transition-colors">Saved Favorites</Link></li>
              <li><Link to="/orders" className="text-gray-400 hover:text-white transition-colors">Track Orders</Link></li>
            </ul>
          </div>

          {/* Top Cuisines */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-white tracking-wider">Top Cuisines</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/search?q=pizza" className="text-gray-400 hover:text-white transition-colors">Artisanal Pizzas</Link></li>
              <li><Link to="/search?q=biryani" className="text-gray-400 hover:text-white transition-colors">Dum Biryani</Link></li>
              <li><Link to="/search?q=burger" className="text-gray-400 hover:text-white transition-colors">Gourmet Burgers</Link></li>
              <li><Link to="/search?q=chinese" className="text-gray-400 hover:text-white transition-colors">Chinese & Momos</Link></li>
              <li><Link to="/search?q=desserts" className="text-gray-400 hover:text-white transition-colors">Desserts & Brownies</Link></li>
            </ul>
          </div>

          {/* Available Cities */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-white tracking-wider">Delivery Hubs</h4>
            <ul className="space-y-2 text-xs">
              <li className="text-gray-400">📍 Pune, MH</li>
              <li className="text-gray-400">📍 Mumbai, MH</li>
              <li className="text-gray-400">📍 Kolhapur, MH</li>
              <li className="text-gray-400">📍 Sangli, MH</li>
              <li className="text-gray-400">📍 Nashik, MH</li>
            </ul>
          </div>
        </div>

        {/* Newsletter and Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md w-full">
            <div className="relative flex-1">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="email"
                required
                placeholder="Enter email for secret 50% discount coupons..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-[#FF6B35] text-xs text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#FF6B35] hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 shrink-0 transition-colors"
            >
              Get Deals
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center md:text-right">
            © {new Date().getFullYear()} BiteBox Inc. All rights reserved. Crafted with ❤️ for food lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}
