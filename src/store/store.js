import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "../slice/moviesSlice";

export const store = configureStore({
    reducer:{
        movie:movieReducer
    }
})