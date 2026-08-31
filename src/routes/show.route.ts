import { Router } from "express";
import { isAdminOrIsClient, isAuthenticated } from "../middlewares/user.middleware";
import { createShowController, deleteShowController, getShowsController, updateShowController } from "../controllers/show.controller";
import { validateCreateShowRequest, validateUpdateShowRequest } from "../middlewares/show.middleware";

const showRouter = Router();

showRouter.post('/',isAuthenticated,validateCreateShowRequest,createShowController);
showRouter.get("/",isAuthenticated,getShowsController)
showRouter.delete("/:id",isAuthenticated,isAdminOrIsClient,deleteShowController);
showRouter.patch("/:id",isAuthenticated,isAdminOrIsClient,validateUpdateShowRequest,updateShowController)

export default showRouter;