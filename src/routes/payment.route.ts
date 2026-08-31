import { Router } from "express";
import { createPaymentController, getAllPaymentsByUserController } from "../controllers/payment.controller";
import { isAuthenticated } from "../middlewares/user.middleware";
import { getPaymentByIdController } from "../controllers/payment.controller";
import {  validateCreatePaymentRequest } from "../middlewares/payment.middleware";

const paymentRouter = Router();

paymentRouter.post('/',isAuthenticated,validateCreatePaymentRequest,createPaymentController);
paymentRouter.get('/all',isAuthenticated,getAllPaymentsByUserController);
paymentRouter.get('/:id',isAuthenticated,getPaymentByIdController);

export default paymentRouter;