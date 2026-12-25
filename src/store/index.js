import { configureStore } from "@reduxjs/toolkit";
import bookingSeatReducer from "../booking-seat/slice";

export const store = configureStore({
  reducer: {
    bookingSeat: bookingSeatReducer,
  },
});
