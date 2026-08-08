import React, { createContext, useContext, useState, useEffect } from "react";

const DEMO_USER = {
  id: "usr_99812",
  name: "Abhijeet Khaire",
  email: "abhijeet@example.com",
  phone: "+91 98765 43210",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
  role: "admin", // Allows access to /admin dashboard demo seamlessly
  memberSince: "July 2024",
  addresses: [
    {
      id: "addr-1",
      tag: "Home",
      isDefault: true,
      fullName: "Abhijeet Khaire",
      phone: "+91 98765 43210",
      house: "Flat 402, Sunshine Heights",
      street: "Lane 5, Koregaon Park",
      city: "Pune",
      state: "Maharashtra",
      pinCode: "411001",
    },
    {
      id: "addr-2",
      tag: "Office",
      isDefault: false,
      fullName: "Abhijeet Khaire",
      phone: "+91 98765 43210",
      house: "Cyber City Tower 3, 5th Floor",
      street: "Magarpatta City, Hadapsar",
      city: "Pune",
      state: "Maharashtra",
      pinCode: "411028",
    }
  ],
  savedPaymentMethods: [
    { id: "pay-1", type: "UPI", title: "Google Pay UPI", detail: "bitebox@okhdfcbank", isDefault: true },
    { id: "pay-2", type: "Card", title: "HDFC Millennia Credit Card", detail: "•••• 4242 (Exp 09/28)", isDefault: false },
  ]
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("bitebox_auth_user");
    return saved ? JSON.parse(saved) : DEMO_USER;
  });
  const [isAdminMode, setIsAdminMode] = useState(true);

  useEffect(() => {
    if (user) {
      localStorage.setItem("bitebox_auth_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("bitebox_auth_user");
    }
  }, [user]);

  const login = (email, password) => {
    // Simulated demo login
    const newUser = {
      ...DEMO_USER,
      email: email || DEMO_USER.email,
      name: email ? email.split("@")[0].toUpperCase() : DEMO_USER.name,
    };
    setUser(newUser);
    return true;
  };

  const register = (fullName, email, phone) => {
    const newUser = {
      ...DEMO_USER,
      id: "usr_" + Date.now(),
      name: fullName || "Foodie Explorer",
      email: email || "user@bitebox.in",
      phone: phone || "+91 98000 00000",
      memberSince: "Today",
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : prev));
  };

  const addAddress = (newAddress) => {
    setUser((prev) => {
      if (!prev) return prev;
      const addrWithId = { ...newAddress, id: "addr-" + Date.now() };
      return {
        ...prev,
        addresses: [...(prev.addresses || []), addrWithId],
      };
    });
  };

  const deleteAddress = (addressId) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        addresses: (prev.addresses || []).filter((a) => a.id !== addressId),
      };
    });
  };

  const toggleAdminMode = () => {
    setIsAdminMode((prev) => !prev);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: !!(user && (user.role === "admin" || isAdminMode)),
        isAdminMode,
        toggleAdminMode,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
