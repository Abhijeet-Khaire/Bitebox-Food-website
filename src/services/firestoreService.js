import { db, auth } from "./firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { restaurants as defaultRestaurants } from "../data/restaurants";
import { foods as defaultFoods } from "../data/foods";
import { sampleOrders as defaultOrders } from "../data/sampleOrders";

// Fallback local persistence keys
const LS_KEYS = {
  RESTAURANTS: "bitebox_db_restaurants",
  FOODS: "bitebox_db_foods",
  ORDERS: "bitebox_db_orders",
  FAVORITES: "bitebox_db_favorites",
};

// Helper to check if live Firestore instance is ready
const isFirestoreReady = () => !!db;

// ============================================================================
// RESTAURANTS SERVICE
// ============================================================================
export async function getRestaurantsService() {
  if (isFirestoreReady()) {
    try {
      const snap = await getDocs(collection(db, "restaurants"));
      if (!snap.empty) {
        return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      }
    } catch (err) {
      console.warn("Firestore restaurants fetch fallback:", err.message);
    }
  }

  // Local fallback
  const local = localStorage.getItem(LS_KEYS.RESTAURANTS);
  return local ? JSON.parse(local) : defaultRestaurants;
}

export async function saveRestaurantService(restaurantData) {
  const restId = restaurantData.id || "rest-" + Date.now();
  const restObj = { ...restaurantData, id: restId };

  if (isFirestoreReady()) {
    try {
      await setDoc(doc(db, "restaurants", restId), restObj);
    } catch (err) {
      console.warn("Firestore save restaurant fallback:", err.message);
    }
  }

  // Local sync
  const current = await getRestaurantsService();
  const filtered = current.filter((r) => r.id !== restId);
  const updated = [restObj, ...filtered];
  localStorage.setItem(LS_KEYS.RESTAURANTS, JSON.stringify(updated));
  return restObj;
}

// ============================================================================
// FOODS SERVICE
// ============================================================================
export async function getFoodsService() {
  if (isFirestoreReady()) {
    try {
      const snap = await getDocs(collection(db, "foods"));
      if (!snap.empty) {
        return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      }
    } catch (err) {
      console.warn("Firestore foods fetch fallback:", err.message);
    }
  }

  const local = localStorage.getItem(LS_KEYS.FOODS);
  return local ? JSON.parse(local) : defaultFoods;
}

export async function saveFoodService(foodData) {
  const foodId = foodData.id || "food-" + Date.now();
  const foodObj = { ...foodData, id: foodId };

  if (isFirestoreReady()) {
    try {
      await setDoc(doc(db, "foods", foodId), foodObj);
    } catch (err) {
      console.warn("Firestore save food fallback:", err.message);
    }
  }

  const current = await getFoodsService();
  const filtered = current.filter((f) => f.id !== foodId);
  const updated = [foodObj, ...filtered];
  localStorage.setItem(LS_KEYS.FOODS, JSON.stringify(updated));
  return foodObj;
}

// ============================================================================
// ORDERS SERVICE
// ============================================================================
export async function createOrderService(orderData) {
  const orderId = orderData.id || `BB-${Math.floor(10000 + Math.random() * 90000)}`;
  const orderObj = { ...orderData, id: orderId, timestamp: Date.now() };

  if (isFirestoreReady()) {
    try {
      await setDoc(doc(db, "orders", orderId), orderObj);
    } catch (err) {
      console.warn("Firestore create order fallback:", err.message);
    }
  }

  const existingRaw = localStorage.getItem("bitebox_orders_history");
  const existingList = existingRaw ? JSON.parse(existingRaw) : defaultOrders;
  const updated = [orderObj, ...existingList];
  localStorage.setItem("bitebox_orders_history", JSON.stringify(updated));
  return orderObj;
}

export async function updateOrderStatusService(orderId, newStatus, newStep) {
  if (isFirestoreReady()) {
    try {
      await updateDoc(doc(db, "orders", orderId), {
        status: newStatus,
        statusStep: newStep,
      });
    } catch (err) {
      console.warn("Firestore update order fallback:", err.message);
    }
  }

  const existingRaw = localStorage.getItem("bitebox_orders_history");
  const existingList = existingRaw ? JSON.parse(existingRaw) : defaultOrders;
  const updated = existingList.map((o) =>
    o.id === orderId ? { ...o, status: newStatus, statusStep: newStep } : o
  );
  localStorage.setItem("bitebox_orders_history", JSON.stringify(updated));
  return true;
}

// ============================================================================
// AUTHENTICATION HELPERS
// ============================================================================
export async function firebaseAuthLogin(email, password) {
  if (auth) {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCred.user };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }
  return { success: true, isDemo: true };
}

export async function firebaseAuthRegister(email, password) {
  if (auth) {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCred.user };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }
  return { success: true, isDemo: true };
}

export async function firebaseAuthLogout() {
  if (auth) {
    try {
      await signOut(auth);
    } catch (e) {}
  }
  return true;
}
