import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  darkModeEnable : true
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      console.log("Here");
      state.darkModeEnable = !state.darkModeEnable
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
