import { Router } from "express";
import { createMovieController, deleteMovieController, fetchMovieController, getMovieController, updateMovieController } from "../controllers/movie.controller";
import { validateMovieCreateRequest } from "../middlewares/movie.middleware";
import { isAdmin, isAuthenticated } from "../middlewares/user.middleware";

const movieRouter:Router = Router();

movieRouter.post('/',isAuthenticated,isAdmin,validateMovieCreateRequest,createMovieController)
movieRouter.delete('/:movieId',isAuthenticated,isAdmin,deleteMovieController)
movieRouter.get('/:movieId',getMovieController)
movieRouter.get("/",fetchMovieController)
movieRouter.put('/:movieId',isAuthenticated,isAdmin,updateMovieController)


export default movieRouter