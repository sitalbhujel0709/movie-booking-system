import { Router } from "express";
import { createTheatreController, deleteTheatreController, getAllTheatresController, getTheatreController, updateTheatreController } from "../controllers/theatre.controller";
import { validateTheatreCreateRequest } from "../middlewares/theatre.middleware";

const theatreRouter:Router = Router();

theatreRouter.post('/',validateTheatreCreateRequest,createTheatreController)
theatreRouter.delete('/:theatreId',deleteTheatreController)
theatreRouter.get('/:theatreId',getTheatreController)
theatreRouter.get('/',getAllTheatresController)
theatreRouter.put('/:theatreId',updateTheatreController)

export default theatreRouter