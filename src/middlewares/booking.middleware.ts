import type { Request,Response,NextFunction } from "express"
import mongoose from "mongoose"
import Theatre from "../models/theatre.model"
import Movie from "../models/movie.model"
import { errorResponseBody } from "../utils/responseBody"
import { getUserById } from "../services/user.service"
export const validateCreateBookingRequest = async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const {theatreId,movieId,timing,noOfSeats,totalCosts} = req.body
        if(!theatreId || !mongoose.isValidObjectId(theatreId)){
            errorResponseBody.message = "Invalid theatreId"
            return res.status(400).json(errorResponseBody)
        }
        if(!movieId || !mongoose.isValidObjectId(movieId)){
            errorResponseBody.message = "Invalid movieId"
            return res.status(400).json(errorResponseBody)
        }
        const theatre = await Theatre.findById(theatreId);
        if(!theatre){
            errorResponseBody.message = "Theatre not found"
            return res.status(404).json(errorResponseBody)
        }
        const moviesInTheatre = theatre.movies.map((movie)=>movie.toString());
        const moviesExistsInTheatre = moviesInTheatre.includes(movieId.toString())
        if(!moviesExistsInTheatre){
            errorResponseBody.message = "Movie does not exists in theatre"
            return res.status(404).json(errorResponseBody)
        }
        if(!timing){
            errorResponseBody.message = "Timing is required"
            return res.status(400).json(errorResponseBody)
        }
        if(!noOfSeats){
            errorResponseBody.message = "No of seats is required"
            return res.status(400).json(errorResponseBody)
        }
        if(!totalCosts){
            errorResponseBody.message = "Total costs is required"
            return res.status(400).json(errorResponseBody)
        }
        next();
    } catch (error:any) {
        return res.status(500).json({
            message:"Internal server error",
            error:error.message,
            success:false
        })
    }
}

export const canChangeStatus = async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const userId = (req as any).id;
        const user = await getUserById(userId);
        if(user.userRole === "CUSTOMER" && req.body && req.body.status !== "CANCELLED"){
            errorResponseBody.err = "you are not allowed to change status "
            return res.status(401).json(errorResponseBody)
        }
        next();
    } catch (error) {
        console.error(error);
    }
}