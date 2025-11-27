import { createSlice } from "@reduxjs/toolkit";

const savedData = JSON.parse(localStorage.getItem("subscription")) || {
  plan: {},
  addons: "",
  cardDetails: {},
  cardError: false,
  hasUnlockedDevice: false, 
};

const subscriptionSlice = createSlice({
  name: "subscription",
  initialState: savedData,
  reducers: {
    setPlan: (state, action) => {
      state.plan = action.payload;
      localStorage.setItem("subscription", JSON.stringify(state));
    },
    setAddons: (state, action) => {
      state.addons = action.payload;
      localStorage.setItem("subscription", JSON.stringify(state));
    },
    setCardError: (state, action) => {
      state.cardError = action.payload;
      localStorage.setItem("subscription", JSON.stringify(state));
    },
    setCardDetails: (state, action) => {
      const payload = action.payload;
      if (Object.keys(payload).length === 0) {
        state.cardDetails = {};
      } else {
        state.cardDetails = {
          ...state.cardDetails,
          ...payload,
        };
      }
      localStorage.setItem("subscription", JSON.stringify(state));
    },

    setUnlockedDevice: (state) => {
      state.hasUnlockedDevice = true;
      localStorage.setItem("subscription", JSON.stringify(state));
    },

    clearAll: (state) => {
      state.plan = {};
      state.addons = "";
      state.cardDetails = {};
      state.cardError = false;
      state.hasUnlockedDevice = false; 
      localStorage.removeItem("subscription");
    },
  },
});

export const {
  setPlan,
  setAddons,
  setCardDetails,
  setCardError,
  clearAll,
  setUnlockedDevice, 
} = subscriptionSlice.actions;

export default subscriptionSlice.reducer;
