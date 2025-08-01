import { configureStore } from "@reduxjs/toolkit";
import carReducer from "./slices/carList";

 const store = configureStore({
  reducer: {
    cars: carReducer,
  },
});
export default store;