// src/features/appointmentSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  open: false,
};

const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {
    openAppointment: (state) => {
      state.open = true;
    },
    closeAppointment: (state) => {
      state.open = false;
    },
  },
});

export const { openAppointment, closeAppointment } = appointmentSlice.actions;
export default appointmentSlice.reducer;
