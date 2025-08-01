import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from "axios";

export const fetchCars = createAsyncThunk("cars/fetchCars", async () => {
    try {
        const response = await axios.get("/cars.json");
        return response.data;
    } catch (error) {
        console.error("Failed to fetch cars:", error);
        throw error;
    }
});