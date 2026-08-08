import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    heroTitle: "Craving something delicious?",
    heroSubtitle: "Discover the best food around you and get it delivered to your doorstep.",
    exploreFood: "Explore Food",
    viewRestaurants: "View Restaurants",
    foodCategories: "Food Categories",
    popularRestaurants: "Popular Restaurants",
    topDishes: "Top Picked Food Items",
    cart: "Cart",
    orders: "Orders",
    offers: "Offers",
    admin: "Admin",
    tagline: "Good food. Great mood.",
  },
  hi: {
    heroTitle: "कुछ स्वादिष्ट खाने का मन है?",
    heroSubtitle: "अपने आस-पास के सबसे बेहतरीन खाने का आनंद लें, सीधा आपके दरवाज़े पर।",
    exploreFood: "खाना खोजें",
    viewRestaurants: "रेस्टोरेंट देखें",
    foodCategories: "खाद्य श्रेणियां",
    popularRestaurants: "लोकप्रिय रेस्टोरेंट",
    topDishes: "शीर्ष पसंदीदा व्यंजन",
    cart: "कार्ट",
    orders: "ऑर्डर्स",
    offers: "ऑफ़र्स",
    admin: "एडमिन",
    tagline: "स्वादिष्ट खाना। बेहतरीन मूड।",
  },
  mr: {
    heroTitle: "काहीतरी चवदार खावंसं वाटतंय?",
    heroSubtitle: "तुमच्या जवळचे सर्वोत्तम पदार्थ शोधा आणि घरपोच मागवा.",
    exploreFood: "खाद्यपदार्थ शोधा",
    viewRestaurants: "हॉटेल्स पहा",
    foodCategories: "खाद्य वर्ग",
    popularRestaurants: "लोकप्रिय हॉटेल्स",
    topDishes: "खास निवडक डिशेस",
    cart: "कार्ट",
    orders: "ऑर्डर्स",
    offers: "ऑफर",
    admin: "प्रशासन",
    tagline: "उत्तम जेवण. मस्त मूड.",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("bitebox_lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("bitebox_lang", lang);
  }, [lang]);

  const t = (key) => {
    return translations[lang]?.[key] || translations["en"]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, supportedLangs: ["en", "hi", "mr"] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
