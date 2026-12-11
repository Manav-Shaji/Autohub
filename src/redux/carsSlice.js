import { createSlice } from "@reduxjs/toolkit";
import starterCars from "../data/cars.js";

const carsSlice = createSlice({
  name: "cars",
  initialState: starterCars,
  reducers: {
    carAdded(state, action) {
      const nextId = Math.max(Date.now(), ...state.map((car) => car.id + 1));
      state.push({ ...action.payload, id: nextId });
    },
    carUpdated(state, action) {
      const index = state.findIndex((car) => car.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },
    carDeleted(state, action) {
      return state.filter((car) => car.id !== action.payload);
    },
  },
});

export const { carAdded, carUpdated, carDeleted } = carsSlice.actions;
export default carsSlice.reducer;
