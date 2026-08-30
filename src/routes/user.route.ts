import { Router } from "express";
import { isAdmin, isAuthenticated, validateUpdateRoleOrStatusRequest } from "../middlewares/user.middleware";
import { updateUserRoleOrStatusController } from "../controllers/user.controller";

const userRouter = Router();

userRouter.put('/:id',isAuthenticated,isAdmin,validateUpdateRoleOrStatusRequest,updateUserRoleOrStatusController)

export default userRouter