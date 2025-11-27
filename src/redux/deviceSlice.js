import { createSlice } from "@reduxjs/toolkit";

const savedDevices = JSON.parse(localStorage.getItem("devicesData")) || {
  devices: [
    {
      deviceType: "Primary GPS",
      serialNumber: "",
      image: "",
      toggleState: true,
      isVisibleToggle: true,
    },
    {
      deviceType: "Secondary GPS",
      serialNumber: "",
      image: "",
      toggleState: true,
      isVisibleToggle: true,
    },
    {
      deviceType: "Drive mate Go",
      serialNumber: "",
      image: "",
      toggleState: true,
      isVisibleToggle: true,
    },
    {
      deviceType: "Lockbox",
      serialNumber: "",
      image: "",
      toggleState: true,
      isVisibleToggle: false,
    },
  ],
};

const devicesSlice = createSlice({
  name: "devices",
  initialState: savedDevices,

  reducers: {
    setSerialNumber: (state, action) => {
      const { index, value } = action.payload;
      state.devices[index].serialNumber = value;

      localStorage.setItem("devicesData", JSON.stringify(state));
    },

    setImage: (state, action) => {
      const { index, base64 } = action.payload;
      state.devices[index].image = base64;

      localStorage.setItem("devicesData", JSON.stringify(state));
    },

    setToggle: (state, action) => {
      const { index, value } = action.payload;
      state.devices[index].toggleState = value;

      if (!value) {
        state.devices[index].serialNumber = "";
        state.devices[index].image = "";
      }

      localStorage.setItem("devicesData", JSON.stringify(state));
    },

    resetDevices: (state) => {
      state.devices = savedDevices.devices;
      localStorage.removeItem("devicesData");
    },
  },
});

export const { setSerialNumber, setImage, setToggle, resetDevices } =
  devicesSlice.actions;

export default devicesSlice.reducer;
