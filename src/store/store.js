import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/products/productsSlice";

// --- LocalStorage persistence (Bonus) ---
const STORAGE_KEY = "inventoryState_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function saveState(state) {
  try {
    const toSave = { products: state.products };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // ignore write errors
  }
}

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => saveState(store.getState()));

export default store;
