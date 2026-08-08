import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import { LocationProvider } from "./context/LocationContext";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { CartProvider } from "./context/CartContext";

// Layouts
import { RootLayout } from "./layouts/RootLayout";
import { AdminLayout } from "./layouts/AdminLayout";

// Customer Pages
import { HomePage } from "./pages/HomePage";
import { RestaurantsPage } from "./pages/RestaurantsPage";
import { RestaurantDetailPage } from "./pages/RestaurantDetailPage";
import { FoodDetailPage } from "./pages/FoodDetailPage";
import { DishesPage } from "./pages/DishesPage";
import { SearchPage } from "./pages/SearchPage";
import { OffersPage } from "./pages/OffersPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrderSuccessPage } from "./pages/OrderSuccessPage";
import { OrdersHistoryPage } from "./pages/OrdersHistoryPage";
import { OrderTrackingPage } from "./pages/OrderTrackingPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DeliveryDriverApp } from "./pages/delivery/DeliveryDriverApp";
import { NotFoundPage } from "./pages/NotFoundPage";

// Admin Dashboard Pages
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminRestaurants } from "./pages/admin/AdminRestaurants";
import { AdminFoods } from "./pages/admin/AdminFoods";
import { AdminOrders } from "./pages/admin/AdminOrders";
import { AdminUsers } from "./pages/admin/AdminUsers";

import { ScrollToTop } from "./components/common/ScrollToTop";

export default function App() {
  return (
    <ToastProvider>
      <LocationProvider>
        <AuthProvider>
          <FavoritesProvider>
            <CartProvider>
              <BrowserRouter>
                <ScrollToTop />
                <Routes>
                  {/* Public Storefront Layout */}
                  <Route element={<RootLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/restaurants" element={<RestaurantsPage />} />
                    <Route path="/dishes" element={<DishesPage />} />
                    <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
                    <Route path="/food/:id" element={<FoodDetailPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/offers" element={<OffersPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/order-success" element={<OrderSuccessPage />} />
                    <Route path="/orders" element={<OrdersHistoryPage />} />
                    <Route path="/orders/:id" element={<OrderTrackingPage />} />
                    <Route path="/driver" element={<DeliveryDriverApp />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                  </Route>

                  {/* Admin Management Portal */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="restaurants" element={<AdminRestaurants />} />
                    <Route path="foods" element={<AdminFoods />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="users" element={<AdminUsers />} />
                  </Route>

                  {/* 404 Catch-All */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </BrowserRouter>
            </CartProvider>
          </FavoritesProvider>
        </AuthProvider>
      </LocationProvider>
    </ToastProvider>
  );
}
