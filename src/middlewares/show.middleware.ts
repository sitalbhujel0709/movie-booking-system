import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Theatre from "../models/theatre.model";
import Movie from "../models/movie.model";
import { errorResponseBody } from "../utils/responseBody";

export const validateCreateShowRequest = async (req:Request,res:Response,next:NextFunction) => {
    try {
        const {theatreId,movieId,timing,noOfSeats,price} = req.body
        if(!theatreId || !mongoose.isValidObjectId(theatreId)){
            return res.status(400).json({err:"Invalid theatre Id"})
        }
        if(!movieId || !mongoose.isValidObjectId(movieId)){
            return res.status(400).json({err:"Invalid movie Id"})
        }
        if(!timing){
            return res.status(400).json({err:"timing is required"})
        }
        if(!noOfSeats){
            return res.status(400).json({err:"number of seats is required"})
        }
        if(!price){
            return res.status(400).json({err:"price is required"})
        }
        const theatre = await Theatre.findById(theatreId);
        if(!theatre){
            return res.status(404).json({err:"Theatre not found"})
        }
        const movie = await Movie.findById(movieId);
        if(!movie){
            return res.status(404).json({err:"Movie not found"})
        }
        const theatreMovies = theatre.movies;
        if(!theatreMovies.includes(movieId)){
            return res.status(404).json({err:"Movie not found in theatre"})
        }
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({err:"Internal server error"})
    }
}

export const validateUpdateShowRequest = async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const {theatreId,movieId} = req.body
        if(theatreId || movieId){
            errorResponseBody.err = "We cant update theatre and movie id";
            return res.status(400).json(errorResponseBody)
        }
        next()
    } catch (error) {
        console.error(error);
        return res.status(500).json({err:"Internal server error"})
    }
}