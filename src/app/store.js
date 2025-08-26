// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/themeSlice";
import appointmentReducer from "../features/appointmentSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    appointment: appointmentReducer,
  },
});
