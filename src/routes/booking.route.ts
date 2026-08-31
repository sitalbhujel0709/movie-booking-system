import { Router } from "express";
import { createBookingController, getAllBookingsController, getBookingByIdController, getBookingsController, updateBookingController } from "../controllers/booking.controller";
import { isAdmin, isAuthenticated } from "../middlewares/user.middleware";
import { canChangeStatus, validateCreateBookingRequest } from "../middlewares/booking.middleware";

const bookingRouter = Router();

bookingRouter.post(`/`,isAuthenticated,validateCreateBookingRequest,createBookingController);
bookingRouter.patch(`/:id`,isAuthenticated,canChangeStatus,updateBookingController);
bookingRouter.get(`/`,isAuthenticated,getBookingsController)
bookingRouter.get(`/all`,isAuthenticated,isAdmin,getAllBookingsController)
bookingRouter.get(`/:id`,isAuthenticated,getBookingByIdController)

export default bookingRouter;