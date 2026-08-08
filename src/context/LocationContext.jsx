import React, { createContext, useContext, useState, useEffect } from "react";

const CITIES = [
  { id: "loc-pune", name: "Pune", area: "Koregaon Park / FC Road", state: "Maharashtra", lat: 18.5204, lng: 73.8567, popular: true },
  { id: "loc-mumbai", name: "Mumbai", area: "Bandra / Juhu / Andheri", state: "Maharashtra", lat: 19.0760, lng: 72.8777, popular: true },
  { id: "loc-kolhapur", name: "Kolhapur", area: "Rajarampuri / Tarabai Park", state: "Maharashtra", lat: 16.7050, lng: 74.2433, popular: true },
  { id: "loc-sangli", name: "Sangli", area: "Vishrambag / College Road", state: "Maharashtra", lat: 16.8524, lng: 74.5815, popular: false },
  { id: "loc-nashik", name: "Nashik", area: "College Road / Mahatma Nagar", state: "Maharashtra", lat: 19.9975, lng: 73.7898, popular: true },
];

const DEFAULT_RECENT = [
  { name: "Pune", area: "Koregaon Park, Lane 5", timestamp: "Recently selected", lat: 18.5204, lng: 73.8567 },
  { name: "Mumbai", area: "Bandra West, Hill Road", timestamp: "Yesterday", lat: 19.0760, lng: 72.8777 },
];

const LocationContext = createContext(null);

export function LocationProvider({ children }) {
  const [selectedCity, setSelectedCity] = useState(() => {
    const saved = localStorage.getItem("bitebox_location");
    return saved ? JSON.parse(saved) : CITIES[0];
  });

  const [recentPositions, setRecentPositions] = useState(() => {
    const saved = localStorage.getItem("bitebox_recent_positions");
    return saved ? JSON.parse(saved) : DEFAULT_RECENT;
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    localStorage.setItem("bitebox_location", JSON.stringify(selectedCity));
  }, [selectedCity]);

  useEffect(() => {
    localStorage.setItem("bitebox_recent_positions", JSON.stringify(recentPositions));
  }, [recentPositions]);

  const addRecentPosition = (loc) => {
    setRecentPositions((prev) => {
      const filtered = prev.filter((p) => p.name.toLowerCase() !== loc.name.toLowerCase() || p.area !== loc.area);
      const newEntry = {
        name: loc.name,
        area: loc.area || "Downtown Delivery Zone",
        timestamp: "Just now",
        lat: loc.lat || 18.5204,
        lng: loc.lng || 73.8567,
      };
      return [newEntry, ...filtered].slice(0, 5);
    });
  };

  const selectCity = (cityObj) => {
    setSelectedCity(cityObj);
    addRecentPosition(cityObj);
    setIsLocationModalOpen(false);
  };

  const selectCityByName = (cityName) => {
    const found = CITIES.find((c) => c.name.toLowerCase() === cityName.toLowerCase());
    if (found) {
      selectCity(found);
    }
  };

  const detectCurrentLocation = () => {
    setIsLocating(true);
    // Real browser GPS lookup with simulation fallback
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const detected = {
            id: "loc-gps",
            name: "Pune",
            area: "Current GPS Location (Koregaon Park)",
            state: "Maharashtra",
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setSelectedCity(detected);
          addRecentPosition(detected);
          setIsLocating(false);
          setIsLocationModalOpen(false);
        },
        () => {
          // Fallback if permission dismissed
          const fallback = { ...CITIES[0], area: "GPS Detected (Koregaon Park, Pune)" };
          setSelectedCity(fallback);
          addRecentPosition(fallback);
          setIsLocating(false);
          setIsLocationModalOpen(false);
        }
      );
    } else {
      setTimeout(() => {
        setSelectedCity(CITIES[0]);
        addRecentPosition(CITIES[0]);
        setIsLocating(false);
        setIsLocationModalOpen(false);
      }, 800);
    }
  };

  const removeRecentPosition = (idxToRemove) => {
    setRecentPositions((prev) => prev.filter((_, idx) => idx !== idxToRemove));
  };

  return (
    <LocationContext.Provider
      value={{
        selectedCity,
        setSelectedCity: selectCity,
        cities: CITIES,
        recentPositions,
        addRecentPosition,
        removeRecentPosition,
        isLocationModalOpen,
        setIsLocationModalOpen,
        selectCityByName,
        detectCurrentLocation,
        isLocating,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useLocation must be used within LocationProvider");
  }
  return context;
}
