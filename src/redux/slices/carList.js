import { createSlice } from "@reduxjs/toolkit";
import { fetchCars } from "../../api/fetchCars";

const initialState = {
    carList: [],
    carDetails: {},
    loading: false,
    carDetailsLoading: false,
    error: null
}

const carListSlice = createSlice({
    name: "carList",
    initialState,
    reducers: {
        setSelectedCar: (state, action) => {
          state.selectedCar = action.payload;
        },
      },
    extraReducers: (builder) => {
        builder.addCase(fetchCars.pending, (state) => {
            state.loading = true
        })
        builder.addCase(fetchCars.fulfilled, (state, action) => {
            state.loading = false
            state.carList = action.payload
        })
        builder.addCase(fetchCars.rejected, (state, action) => {
            state.loading = false
            state.products = []
            state.error = action.error
        })
    }

})

export const { setSelectedCar } = carListSlice.actions;

export default carListSlice.reducer