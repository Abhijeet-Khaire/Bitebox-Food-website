import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import { sampleOrders } from "../data/sampleOrders";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency } from "../utils/formatters";
import { ReviewModal } from "../components/common/ReviewModal";
import { soundEffects } from "../utils/soundEffects";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Bike,
  ChefHat,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Star,
  Navigation,
  MessageCircle,
  Package,
  Home,
  CircleDot,
  Utensils,
  Truck,
  HandPlatter,
} from "lucide-react";

export function OrderTrackingPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showSuccess } = useToast();
  const mapRef = useRef(null);

  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // Load from state or localStorage
  const savedOrders = (() => {
    const raw = localStorage.getItem("bitebox_orders_history");
    return raw ? JSON.parse(raw) : sampleOrders;
  })();

  const currentOrder =
    location.state?.order ||
    savedOrders.find((o) => o.id === id) ||
    savedOrders[0];

  // Dynamic step simulation (1 to 4)
  const [activeStep, setActiveStep] = useState(
    location.state?.isNew ? 1 : Math.min(currentOrder.statusStep || 4, 4)
  );
  const [etaMinutes, setEtaMinutes] = useState(currentOrder.estimatedDeliveryMinutes || 25);
  const [etaSeconds, setEtaSeconds] = useState(0);

  // Countdown timer for ETA
  useEffect(() => {
    if (activeStep === 4) return;
    const countdown = setInterval(() => {
      setEtaSeconds((prev) => {
        if (prev === 0) {
          setEtaMinutes((m) => Math.max(0, m - 1));
          return 59;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, [activeStep]);

  // Auto progression demo
  useEffect(() => {
    if (activeStep < 4) {
      const timer = setInterval(() => {
        setActiveStep((prev) => {
          if (prev < 4) {
            setEtaMinutes((m) => Math.max(0, m - 7));
            return prev + 1;
          }
          return prev;
        });
      }, 8000);
      return () => clearInterval(timer);
    } else {
      soundEffects.playOrderSuccessChime();
    }
  }, [activeStep]);

  const timelineSteps = [
    {
      step: 1,
      label: "Order Confirmed",
      desc: "Your order has been received and confirmed",
      icon: <Package size={16} />,
      time: "Just now",
    },
    {
      step: 2,
      label: "Preparing your food",
      desc: "The restaurant is preparing your order",
      icon: <Utensils size={16} />,
      time: "~10 min",
    },
    {
      step: 3,
      label: "On the way",
      desc: `${currentOrder.deliveryPartner?.name || "Delivery partner"} is heading to you`,
      icon: <Bike size={16} />,
      time: "~15 min",
    },
    {
      step: 4,
      label: "Delivered!",
      desc: "Your order has been delivered. Enjoy your meal!",
      icon: <Home size={16} />,
      time: "Now",
    },
  ];

  const handleReorder = () => {
    if (currentOrder.items) {
      currentOrder.items.forEach((item) => {
        addItem(
          {
            id: item.foodId || "food-1",
            restaurantId: currentOrder.restaurantId,
            restaurantName: currentOrder.restaurantName,
            name: item.name,
            price: item.price,
            image: currentOrder.restaurantImage || "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
            isVeg: true,
          },
          {
            selectedSizeObj: item.selectedSize ? { name: item.selectedSize, price: 0 } : null,
            selectedCrustObj: item.selectedCrust ? { name: item.selectedCrust, price: 0 } : null,
            selectedToppingsList: (item.selectedToppings || []).map((t) => ({ name: t, price: 0 })),
          },
          item.quantity || 1
        );
      });
      showSuccess("Items Added to Cart!", "Previous order dishes have been added to your basket.");
      navigate("/cart");
    }
  };

  // Map rider position simulation
  const riderProgress = activeStep === 1 ? 5 : activeStep === 2 ? 25 : activeStep === 3 ? 70 : 100;

  // Pune coordinates for realistic map
  const restaurantLat = 18.5362;
  const restaurantLng = 73.8952;
  const homeLat = 18.5362;
  const homeLng = 73.9100;

  const getStatusColor = () => {
    if (activeStep === 4) return "emerald";
    if (activeStep === 3) return "blue";
    return "orange";
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* Compact Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/orders"
          className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-xs"
        >
          <ArrowLeft size={16} className="text-gray-600" />
        </Link>

        <div className="text-center">
          <h1 className="text-sm font-bold text-gray-900">Order #{currentOrder.id}</h1>
          <p className="text-[11px] text-gray-400">{currentOrder.date}</p>
        </div>

        <button
          onClick={handleReorder}
          className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-xs"
          title="Reorder"
        >
          <RotateCcw size={14} className="text-gray-600" />
        </button>
      </div>

      {/* ===== HERO: Live Map Section ===== */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200" style={{ height: "280px" }}>
        {/* OpenStreetMap Tile Background */}
        <div ref={mapRef} className="absolute inset-0 bg-[#E8E4DF]">
          <img
            src={`https://tile.openstreetmap.org/14/14574/8509.png`}
            alt=""
            className="absolute opacity-60"
            style={{ width: "256px", height: "256px", top: "0", left: "0" }}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <img
            src={`https://tile.openstreetmap.org/14/14575/8509.png`}
            alt=""
            className="absolute opacity-60"
            style={{ width: "256px", height: "256px", top: "0", left: "256px" }}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <img
            src={`https://tile.openstreetmap.org/14/14574/8510.png`}
            alt=""
            className="absolute opacity-60"
            style={{ width: "256px", height: "256px", top: "256px", left: "0" }}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <img
            src={`https://tile.openstreetmap.org/14/14575/8510.png`}
            alt=""
            className="absolute opacity-60"
            style={{ width: "256px", height: "256px", top: "256px", left: "256px" }}
            onError={(e) => { e.target.style.display = "none"; }}
          />

          {/* Custom map overlay with roads pattern */}
          <div className="absolute inset-0" style={{
            background: `
              linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.15) 100%),
              radial-gradient(circle at 30% 50%, rgba(200,230,200,0.3) 0%, transparent 40%),
              radial-gradient(circle at 70% 50%, rgba(200,220,240,0.3) 0%, transparent 40%)
            `
          }} />

          {/* SVG Route Path */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 280" preserveAspectRatio="none">
            {/* Route dashed background */}
            <path
              d="M 120 180 C 200 180, 220 100, 320 110 C 420 120, 400 200, 500 170 C 560 150, 620 90, 680 140"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeDasharray="8 6"
              opacity="0.4"
            />
            {/* Active route */}
            <path
              d="M 120 180 C 200 180, 220 100, 320 110 C 420 120, 400 200, 500 170 C 560 150, 620 90, 680 140"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="1000"
              strokeDashoffset={1000 - (riderProgress / 100) * 1000}
              style={{ transition: "stroke-dashoffset 1.5s ease-in-out" }}
            />
          </svg>

          {/* Restaurant Pin */}
          <div className="absolute flex flex-col items-center" style={{ left: "120px", top: "145px" }}>
            <div className="w-10 h-10 rounded-full bg-[#FF6B35] shadow-lg shadow-orange-500/30 flex items-center justify-center border-[3px] border-white">
              <Utensils size={16} className="text-white" />
            </div>
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#FF6B35] -mt-[1px]" />
            <span className="mt-1 text-[10px] font-bold text-gray-700 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
              {currentOrder.restaurantName}
            </span>
          </div>

          {/* Home Pin */}
          <div className="absolute flex flex-col items-center" style={{ left: "660px", top: "105px" }}>
            <div className="w-10 h-10 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30 flex items-center justify-center border-[3px] border-white">
              <Home size={16} className="text-white" />
            </div>
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-emerald-500 -mt-[1px]" />
            <span className="mt-1 text-[10px] font-bold text-gray-700 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">
              Home
            </span>
          </div>

          {/* Animated Rider Marker */}
          {activeStep >= 3 && activeStep < 4 && (
            <div
              className="absolute transition-all duration-[1500ms] ease-in-out"
              style={{
                left: `${100 + (riderProgress / 100) * 580}px`,
                top: `${180 - Math.sin((riderProgress / 100) * Math.PI) * 80}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Pulsing GPS ring */}
              <div className="absolute inset-0 -m-3 rounded-full bg-blue-500/20 animate-ping" />
              <div className="absolute inset-0 -m-2 rounded-full bg-blue-500/10" />
              <div className="w-10 h-10 rounded-full bg-blue-600 shadow-xl shadow-blue-500/40 flex items-center justify-center border-[3px] border-white relative z-10">
                <Bike size={16} className="text-white" />
              </div>
            </div>
          )}
        </div>

        {/* Top-left: Live badge */}
        <div className="absolute top-3 left-3 z-20">
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md rounded-full px-3 py-1.5 shadow-md border border-gray-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-bold text-gray-800">Live Tracking</span>
          </div>
        </div>

        {/* Top-right: ETA pill */}
        <div className="absolute top-3 right-3 z-20">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2 shadow-md border border-gray-100 text-center">
            {activeStep === 4 ? (
              <>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Delivered</p>
                <p className="text-lg font-black text-gray-900 leading-none mt-0.5">🎉</p>
              </>
            ) : (
              <>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Arriving in</p>
                <p className="text-xl font-black text-gray-900 font-display leading-none mt-0.5 tabular-nums">
                  {etaMinutes}
                  <span className="text-xs font-bold text-gray-400 ml-0.5">min</span>
                </p>
              </>
            )}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-10" />
      </div>

      {/* ===== Main Content Grid ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-4">

          {/* Status Card with Horizontal Progress */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-5">
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                activeStep === 4
                  ? "bg-emerald-100 text-emerald-600"
                  : activeStep === 3
                  ? "bg-blue-100 text-blue-600"
                  : "bg-orange-100 text-[#FF6B35]"
              }`}>
                {activeStep === 4 ? <CheckCircle2 size={22} /> : activeStep === 3 ? <Bike size={22} /> : activeStep === 2 ? <ChefHat size={22} /> : <ShoppingBag size={22} />}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-gray-900">
                  {timelineSteps[activeStep - 1]?.label}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {timelineSteps[activeStep - 1]?.desc}
                </p>
              </div>
            </div>

            {/* Horizontal Step Progress Bar */}
            <div className="flex items-center gap-1">
              {timelineSteps.map((s, idx) => (
                <div key={s.step} className="flex-1 flex items-center gap-1">
                  <div className="flex-1 relative">
                    <div className="h-[6px] rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          activeStep > s.step
                            ? "bg-emerald-500 w-full"
                            : activeStep === s.step
                            ? `${activeStep === 4 ? "bg-emerald-500" : "bg-blue-500"} w-1/2`
                            : "bg-transparent w-0"
                        }`}
                        style={{
                          width: activeStep > s.step ? "100%" : activeStep === s.step ? "50%" : "0%",
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Step labels below progress */}
            <div className="flex mt-2.5">
              {timelineSteps.map((s) => (
                <div key={s.step} className="flex-1 text-center">
                  <span className={`text-[10px] font-semibold ${
                    activeStep >= s.step ? "text-gray-700" : "text-gray-300"
                  }`}>
                    {s.label.split(" ")[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical Timeline */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={14} className="text-gray-400" />
              Order Timeline
            </h3>

            <div className="space-y-0">
              {timelineSteps.map((s, idx) => {
                const isPassed = activeStep >= s.step;
                const isCurrent = activeStep === s.step;
                const isLast = idx === timelineSteps.length - 1;

                return (
                  <div key={s.step} className="flex gap-3.5">
                    {/* Left: Icon + connector */}
                    <div className="flex flex-col items-center shrink-0">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCurrent
                            ? activeStep === 4
                              ? "bg-emerald-500 text-white ring-4 ring-emerald-100"
                              : "bg-blue-500 text-white ring-4 ring-blue-100"
                            : isPassed
                            ? "bg-emerald-500 text-white"
                            : "bg-gray-100 text-gray-300"
                        }`}
                      >
                        {isPassed && !isCurrent ? (
                          <CheckCircle2 size={14} />
                        ) : (
                          s.icon
                        )}
                      </div>
                      {!isLast && (
                        <div
                          className={`w-[2px] h-10 transition-all duration-500 ${
                            activeStep > s.step ? "bg-emerald-300" : "bg-gray-100"
                          }`}
                        />
                      )}
                    </div>

                    {/* Right: Content */}
                    <div className={`flex-1 pb-4 ${isLast ? "pb-0" : ""}`}>
                      <div className="flex items-center justify-between">
                        <h4
                          className={`text-sm font-semibold ${
                            isCurrent
                              ? "text-gray-900"
                              : isPassed
                              ? "text-gray-700"
                              : "text-gray-300"
                          }`}
                        >
                          {s.label}
                        </h4>
                        {isCurrent && activeStep < 4 && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500" />
                            </span>
                            Now
                          </span>
                        )}
                      </div>
                      <p className={`text-xs mt-0.5 ${isPassed ? "text-gray-500" : "text-gray-300"}`}>
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delivery Partner Card */}
          {currentOrder.deliveryPartner && activeStep >= 3 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {currentOrder.deliveryPartner.name.charAt(0)}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">
                      {currentOrder.deliveryPartner.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="flex items-center gap-0.5 text-xs text-gray-500">
                        <Star size={11} className="text-amber-500 fill-amber-500" />
                        <span className="font-semibold">{currentOrder.deliveryPartner.rating}</span>
                      </span>
                      <span className="text-gray-200">•</span>
                      <span className="text-[11px] text-gray-400">
                        {currentOrder.deliveryPartner.vehicle}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${currentOrder.deliveryPartner.phone}`}
                    className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors border border-emerald-100"
                    title="Call"
                  >
                    <Phone size={16} />
                  </a>
                  <button
                    className="w-10 h-10 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors border border-blue-100"
                    title="Chat"
                  >
                    <MessageCircle size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Details */}
        <div className="lg:col-span-5 space-y-4">

          {/* Delivery Address */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#FF6B35] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Delivery Address</h4>
                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Home</span>
                </div>
                <p className="text-sm text-gray-700 font-medium mt-1.5 leading-relaxed">
                  {currentOrder.deliveryAddress?.house}, {currentOrder.deliveryAddress?.street}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {currentOrder.deliveryAddress?.city} - {currentOrder.deliveryAddress?.pinCode}
                </p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            {/* Restaurant Header */}
            <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-100 flex items-center gap-3">
              <img
                src={currentOrder.restaurantImage}
                alt={currentOrder.restaurantName}
                className="w-9 h-9 rounded-xl object-cover border border-gray-200"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100";
                }}
              />
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-gray-900 truncate">{currentOrder.restaurantName}</h4>
                <p className="text-[11px] text-gray-400 truncate">{currentOrder.restaurantArea}</p>
              </div>
              <span className="text-[11px] text-gray-400 font-semibold shrink-0">
                {currentOrder.items?.length} items
              </span>
            </div>

            {/* Items List */}
            <div className="px-4 py-3 space-y-3">
              {(currentOrder.items || []).map((item, idx) => (
                <div key={idx} className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="w-5 h-5 rounded border border-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                      {item.selectedSize && (
                        <p className="text-[11px] text-gray-400 truncate mt-0.5">{item.selectedSize}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-gray-800">
                      {formatCurrency((item.price || 0) * (item.quantity || 1))}
                    </p>
                    <p className="text-[11px] text-gray-400">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bill Details */}
            <div className="px-4 py-3 border-t border-dashed border-gray-200 space-y-2 bg-gray-50/30">
              <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Bill Details</h5>

              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Item Total</span>
                <span className="text-gray-700 font-medium">{formatCurrency(currentOrder.itemTotal)}</span>
              </div>
              {currentOrder.discount > 0 && (
                <div className="flex justify-between text-xs">
                  <span className="text-emerald-600">Discount ({currentOrder.couponCode})</span>
                  <span className="text-emerald-600 font-semibold">- {formatCurrency(currentOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Delivery Fee</span>
                <span className={`font-medium ${currentOrder.deliveryFee === 0 ? "text-emerald-600" : "text-gray-700"}`}>
                  {currentOrder.deliveryFee === 0 ? "FREE" : formatCurrency(currentOrder.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Taxes & Charges</span>
                <span className="text-gray-700 font-medium">{formatCurrency(currentOrder.taxes)}</span>
              </div>

              <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between items-center">
                <span className="text-sm font-bold text-gray-900">Total Paid</span>
                <span className="text-base font-black text-gray-900">
                  {formatCurrency(currentOrder.grandTotal)}
                </span>
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                <ShieldCheck size={12} className="text-gray-400" />
                <span className="text-[11px] text-gray-400">
                  Paid via {currentOrder.paymentMethod}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            {activeStep === 4 && (
              <button
                onClick={() => setIsReviewOpen(true)}
                className="flex-1 py-3 rounded-2xl bg-[#FF6B35] hover:bg-[#e55d2b] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Star size={15} className="fill-white" />
                Rate your experience
              </button>
            )}
            <button
              onClick={handleReorder}
              className={`py-3 rounded-2xl bg-white border border-gray-200 hover:border-gray-300 text-sm font-bold text-gray-800 shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 ${
                activeStep === 4 ? "flex-1" : "w-full"
              }`}
            >
              <RotateCcw size={14} className="text-[#FF6B35]" />
              Reorder
            </button>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        targetName={currentOrder.restaurantName}
      />
    </div>
  );
}
