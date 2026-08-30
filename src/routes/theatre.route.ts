import { Router } from "express";
import { checkMovieInTheatreController, createTheatreController, deleteTheatreController, getAllTheatresController, getMoviesInTheatreController, getTheatreController, updateMoviesInTheatreController, updateTheatreController } from "../controllers/theatre.controller";
import { validateTheatreCreateRequest, validateUpdateMovies } from "../middlewares/theatre.middleware";
import { isAdminOrIsClient, isAuthenticated } from "../middlewares/user.middleware";

const theatreRouter:Router = Router();

theatreRouter.post('/',isAuthenticated,isAdminOrIsClient,validateTheatreCreateRequest,createTheatreController)
theatreRouter.delete('/:theatreId',isAuthenticated,isAdminOrIsClient,deleteTheatreController)
theatreRouter.get('/:theatreId',getTheatreController)
theatreRouter.get('/',getAllTheatresController)
theatreRouter.get('/:theatreId/movies',getMoviesInTheatreController)
theatreRouter.get('/:theatreId/movies/:movieId',checkMovieInTheatreController)
theatreRouter.put('/:theatreId',isAuthenticated,isAdminOrIsClient,updateTheatreController);
theatreRouter.put('/:theatreId/movies',isAuthenticated,isAdminOrIsClient,validateUpdateMovies,updateMoviesInTheatreController)

export default theatreRouter