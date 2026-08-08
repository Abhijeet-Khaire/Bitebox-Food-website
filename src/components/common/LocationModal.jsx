import React, { useState } from "react";
import { useLocation } from "../../context/LocationContext";
import { MapPin, Navigation, X, Check, Search, Sparkles, Clock, Trash2 } from "lucide-react";

export function LocationModal() {
  const {
    selectedCity,
    setSelectedCity,
    cities,
    recentPositions,
    removeRecentPosition,
    isLocationModalOpen,
    setIsLocationModalOpen,
    selectCityByName,
    detectCurrentLocation,
    isLocating,
  } = useLocation();

  const [searchQuery, setSearchQuery] = useState("");

  if (!isLocationModalOpen) return null;

  const filteredCities = cities.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-pop">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-orange-100 relative overflow-hidden space-y-4">
        {/* Decorative corner glow */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#FF6B35]/15 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 text-[#FF6B35] flex items-center justify-center">
              <MapPin size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-display">Select Delivery Location</h3>
              <p className="text-xs text-gray-500">Pick your city or recent position for lightning delivery</p>
            </div>
          </div>
          <button
            onClick={() => setIsLocationModalOpen(false)}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Current GPS Detector button */}
        <div>
          <button
            onClick={detectCurrentLocation}
            disabled={isLocating}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/70 hover:border-orange-300 text-left transition-all duration-200 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FF6B35] text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-orange-500/20">
                <Navigation size={18} className={isLocating ? "animate-spin" : ""} />
              </div>
              <div>
                <span className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  Use my current GPS position
                  <Sparkles size={14} className="text-[#FF6B35]" />
                </span>
                <span className="text-xs text-gray-500 block">
                  {isLocating ? "Acquiring live GPS satellite coordinates..." : "Detect exact neighborhood & doorstep"}
                </span>
              </div>
            </div>
            <span className="text-xs font-bold text-[#FF6B35] group-hover:translate-x-1 transition-transform">
              Locate &rarr;
            </span>
          </button>
        </div>

        {/* Recent Positions Section */}
        {recentPositions && recentPositions.length > 0 && !searchQuery.trim() && (
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Clock size={12} className="text-[#FF6B35]" />
              <span>Recent Positions</span>
            </span>

            <div className="flex flex-wrap gap-2">
              {recentPositions.map((pos, idx) => {
                const isSelected = selectedCity.name === pos.name && selectedCity.area === pos.area;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl border text-xs transition-all ${
                      isSelected
                        ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                        : "bg-gray-50 hover:bg-orange-50/80 border-gray-200 text-gray-800"
                    }`}
                  >
                    <button
                      onClick={() => setSelectedCity(pos)}
                      className="font-bold flex items-center gap-1 text-left"
                    >
                      <MapPin size={12} className={isSelected ? "text-white" : "text-[#FF6B35]"} />
                      <span>{pos.name}</span>
                      <span className={isSelected ? "text-orange-100" : "text-gray-400"}>
                        ({pos.area?.split(",")[0]?.split("/")[0]})
                      </span>
                    </button>
                    <button
                      onClick={() => removeRecentPosition(idx)}
                      className={`p-0.5 rounded hover:bg-black/10 transition-colors ${
                        isSelected ? "text-white" : "text-gray-400 hover:text-red-500"
                      }`}
                      title="Remove recent position"
                    >
                      <X size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search city, area, or locality..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35] text-xs font-semibold"
          />
        </div>

        {/* Available Cities List */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            All Cities & Delivery Zones
          </p>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {filteredCities.map((city) => {
              const isSelected = selectedCity.name === city.name;
              return (
                <button
                  key={city.name}
                  onClick={() => selectCityByName(city.name)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "bg-orange-50/80 border-[#FF6B35] shadow-xs"
                      : "bg-white border-gray-100 hover:border-orange-200 hover:bg-gray-50/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isSelected ? "bg-[#FF6B35] text-white" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {city.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">{city.name}</h4>
                      <p className="text-[11px] text-gray-500">{city.area}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                      <Check size={12} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-2 border-t border-gray-100 text-center">
          <p className="text-[11px] text-gray-400">
            🚚 Free doorstep delivery active across all supported regions above ₹299
          </p>
        </div>
      </div>
    </div>
  );
}
