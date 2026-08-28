import { Router } from "express";
import { createMovieController, deleteMovieController, fetchMovieController, getMovieController, updateMovieController } from "../controllers/movie.controller";
import { validateMovieCreateRequest } from "../middlewares/movie.middleware";

const movieRouter:Router = Router();

movieRouter.post('/',validateMovieCreateRequest,createMovieController)
movieRouter.delete('/:movieId',deleteMovieController)
movieRouter.get('/:movieId',getMovieController)
movieRouter.get("/",fetchMovieController)
movieRouter.put('/:movieId',updateMovieController)


export default movieRouter