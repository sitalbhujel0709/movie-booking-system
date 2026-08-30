import { Router } from "express";
import { resetPasswordController, signInController, signUpController } from "../controllers/auth.controller";
import { isAuthenticated, validateAuthRequest, validateResetPasswordRequest, validateSignInRequest } from "../middlewares/user.middleware";

const authRouter = Router();

authRouter.post("/signup",validateAuthRequest,signUpController);
authRouter.post("/signin",validateSignInRequest,signInController);
authRouter.patch("/reset",isAuthenticated,validateResetPasswordRequest,resetPasswordController)


export default authRouter;