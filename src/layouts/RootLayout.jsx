import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/common/Navbar";
import { Footer } from "../components/common/Footer";
import { MobileBottomNav } from "../components/common/MobileBottomNav";
import { LocationModal } from "../components/common/LocationModal";
import { CartDrawer } from "../components/cart/CartDrawer";
import { SearchModal } from "../components/common/SearchModal";
import { LiveSupportChat } from "../components/chat/LiveSupportChat";

export function RootLayout() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FFF8F2]">
      <div>
        <Navbar onOpenSearchModal={() => setIsSearchModalOpen(true)} />
        <main>
          <Outlet />
        </main>
      </div>

      <Footer />
      <MobileBottomNav />
      <LocationModal />
      <CartDrawer />
      <LiveSupportChat />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </div>
  );
}

