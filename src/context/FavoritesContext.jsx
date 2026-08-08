import React, { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "./ToastContext";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favoriteRestaurants, setFavoriteRestaurants] = useState(() => {
    const saved = localStorage.getItem("bitebox_fav_restaurants");
    return saved ? JSON.parse(saved) : ["rest-1", "rest-3", "rest-5"];
  });

  const [favoriteFoods, setFavoriteFoods] = useState(() => {
    const saved = localStorage.getItem("bitebox_fav_foods");
    return saved ? JSON.parse(saved) : ["food-1", "food-8", "food-12"];
  });

  const { showSuccess, showInfo } = useToast();

  useEffect(() => {
    localStorage.setItem("bitebox_fav_restaurants", JSON.stringify(favoriteRestaurants));
  }, [favoriteRestaurants]);

  useEffect(() => {
    localStorage.setItem("bitebox_fav_foods", JSON.stringify(favoriteFoods));
  }, [favoriteFoods]);

  const toggleFavoriteRestaurant = (restaurantId, restaurantName = "Restaurant") => {
    setFavoriteRestaurants((prev) => {
      const exists = prev.includes(restaurantId);
      if (exists) {
        showInfo("Removed from favorites", `${restaurantName} removed.`);
        return prev.filter((id) => id !== restaurantId);
      } else {
        showSuccess("Added to favorites!", `❤️ ${restaurantName} saved to your favorite restaurants.`);
        return [...prev, restaurantId];
      }
    });
  };

  const toggleFavoriteFood = (foodId, foodName = "Dish") => {
    setFavoriteFoods((prev) => {
      const exists = prev.includes(foodId);
      if (exists) {
        showInfo("Removed from favorites", `${foodName} removed.`);
        return prev.filter((id) => id !== foodId);
      } else {
        showSuccess("Saved dish!", `❤️ ${foodName} saved to favorite dishes.`);
        return [...prev, foodId];
      }
    });
  };

  const isRestaurantFavorite = (restaurantId) => favoriteRestaurants.includes(restaurantId);
  const isFoodFavorite = (foodId) => favoriteFoods.includes(foodId);

  return (
    <FavoritesContext.Provider
      value={{
        favoriteRestaurants,
        favoriteFoods,
        toggleFavoriteRestaurant,
        toggleFavoriteFood,
        isRestaurantFavorite,
        isFoodFavorite,
        totalFavoritesCount: favoriteRestaurants.length + favoriteFoods.length,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return context;
}
