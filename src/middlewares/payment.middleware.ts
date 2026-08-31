import type {Request, Response, NextFunction} from "express";
import { isValidObjectId } from "mongoose";

export const validateCreatePaymentRequest = async (req:Request,res:Response,next:NextFunction)=> {
    try {
        const {bookingId,amount} = req.body;
        if(!bookingId || !isValidObjectId(bookingId)){
            return res.status(400).json({
                message:"Booking id is required and must be valid",
                
            })
        }
        if(!amount || isNaN(amount) || amount <= 0){
            return res.status(400).json({
                message:"Amount is required",
                
            })
        }
        next();
    } catch (error) {
        return res.status(500).json({
            message:"Internal server error",
            err:error
        })
    }
}

