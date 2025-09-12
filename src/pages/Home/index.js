import PrimarySearchAppBar from "../../components/Navbar";
import { getMovies } from "../../api/movies";
import { useDispatch,useSelector } from "react-redux";
import { useEffect } from "react";
import MovieCard from "../../components/MovieCard";
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import NavBar from "../../components/Navbar";

export const Home =()=>{
    const dispatch = useDispatch();
    const { movies } = useSelector(state => state.movie);
    // console.log(movies)
    
    useEffect(()=>{
        dispatch(getMovies());
    },[])
    return (
        <>
            <NavBar/>
            <Box sx={{flexGrow:1, marginTop:2}}>
            <Grid container spacing={2}>
                {
                    movies && movies.map(m=><MovieCard key={m?.id} movie={m}/>)
                }
            </Grid>
            </Box>
        </>
    )
}