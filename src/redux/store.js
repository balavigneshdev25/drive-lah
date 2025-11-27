import { configureStore } from "@reduxjs/toolkit";
import subscriptionReducer from "./subscriptionSlice";
import devicesReducer from "./deviceSlice";
import menuReducer from "./menuSlice";

export const store = configureStore({
  reducer: {
    subscription: subscriptionReducer,
    devices:devicesReducer,
    menu: menuReducer, 
  },
});