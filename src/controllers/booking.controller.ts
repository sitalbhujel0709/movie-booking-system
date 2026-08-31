import { createBookingService, getAllBookings, getBookingById, getBookings, updateBookingService } from "../services/booking.service";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import type { Request,Response } from "express";

export const createBookingController = async (req:Request,res:Response)=>{
    try {
        const userId = (req as any).id;
        const response =await createBookingService({...req.body,userId:userId})
        successResponseBody.data = response;
        successResponseBody.message = "successfully updated the movie"
        return res.status(201).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 422){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

export const updateBookingController = async (req:Request,res:Response) => {

    try {
        const {id} = req.params;
        const {noOfSeats,status,timing} = req.body; 
        const response = await updateBookingService(id as string,{noOfSeats,status,timing});
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getBookingsController = async (req:Request,res:Response) => {
    try {
        const id = (req as any).id;
        const response = await getBookings({userId:id});
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched the bookings";
        return res.status(200).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getAllBookingsController = async (req:Request,res:Response) => {
    try {
        const response = await getAllBookings();
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched all bookings";
        return res.status(200).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

export const getBookingByIdController = async (req:Request,res:Response) => {
    try {
        const {id} = req.params;
        const userId = (req as any).id;
        const response = await getBookingById(id as string,userId);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched the booking";
        return res.status(200).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        if(error.code === 403){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}