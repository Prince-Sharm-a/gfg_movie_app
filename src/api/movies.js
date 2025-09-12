import axios from "axios"
import { useDispatch } from "react-redux";
import { setMovie } from "../slice/moviesSlice";


export const getMovies = () => async dispatch =>{
    const url = "https://dummyjson.com/products"
    try{
        const {data} = await axios.get(url);
        dispatch(setMovie(data.products))
        return data.products;
    }catch(err){
        return err.message;
    }
}
