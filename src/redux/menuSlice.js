import { createSlice } from "@reduxjs/toolkit";

const savedMenu = localStorage.getItem("selectedMenu") || "subscription";

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    selectedMenu: savedMenu,
  },
  reducers: {
    setMenu: (state, action) => {
    state.selectedMenu = action.payload;
      localStorage.setItem("selectedMenu", action.payload);
    },
  },
});

export const { setMenu } = menuSlice.actions;
export default menuSlice.reducer;
