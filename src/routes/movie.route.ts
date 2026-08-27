import { Router } from "express";
import { createMovieController, deleteMovieController, fetchMovieController, getMovieController, updateMovieController } from "../controllers/movie.controller";
import { validateMovieCreateRequest } from "../middlewares/movie.middleware";

const movieRouter:Router = Router();

movieRouter.post('/movies',validateMovieCreateRequest,createMovieController)
movieRouter.delete('/movies/:movieId',deleteMovieController)
movieRouter.get('/movies/:movieId',getMovieController)
movieRouter.get("/movies",fetchMovieController)
movieRouter.put('/movies/:movieId',updateMovieController)


export default movieRouter