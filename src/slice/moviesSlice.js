import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    movies:[],
    searchValue:''
}

const movieSlice=createSlice({
    name:"movie",
    initialState,
    reducers:{
        setMovie:(state,action)=>{
            state.movies = action.payload;
        },
        setSearch:(state,action)=>{
            state.searchValue=action.payload;
        }
    }
})

export const { setMovie, setSearch } = movieSlice.actions;
export default movieSlice.reducer;