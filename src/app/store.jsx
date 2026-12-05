
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/authSlice";
import cartReducer from "../features/cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
});

// Save cart to localStorage whenever Redux state changes
store.subscribe(() => {
  const cartItems = store.getState().cart.items;

  localStorage.setItem("cartItems", JSON.stringify(cartItems));
});
