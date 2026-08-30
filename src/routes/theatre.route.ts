import { Router } from "express";
import { checkMovieInTheatreController, createTheatreController, deleteTheatreController, getAllTheatresController, getMoviesInTheatreController, getTheatreController, updateMoviesInTheatreController, updateTheatreController } from "../controllers/theatre.controller";
import { validateTheatreCreateRequest, validateUpdateMovies } from "../middlewares/theatre.middleware";
import { isAuthenticated } from "../middlewares/user.middleware";

const theatreRouter:Router = Router();

theatreRouter.post('/',validateTheatreCreateRequest,createTheatreController)
theatreRouter.delete('/:theatreId',deleteTheatreController)
theatreRouter.get('/:theatreId',getTheatreController)
theatreRouter.get('/',getAllTheatresController)
theatreRouter.get('/:theatreId/movies',getMoviesInTheatreController)
theatreRouter.get('/:theatreId/movies/:movieId',checkMovieInTheatreController)
theatreRouter.put('/:theatreId',updateTheatreController);
theatreRouter.put('/:theatreId/movies',isAuthenticated,validateUpdateMovies,updateMoviesInTheatreController)

export default theatreRouter