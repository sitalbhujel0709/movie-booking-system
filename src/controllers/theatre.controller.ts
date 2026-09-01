import { Request, Response } from "express";
import { checkMovieInTheatre, createTheatreService, deleteTheatreService, getAllTheatresService, getMoviesInTheatre, getTheatreService, updateMoviesInTheatreService, updateTheatreService } from "../services/theatre.service";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import { ObjectId } from "mongoose";
import { sendEmailService } from "../services/email.service";


export const createTheatreController = async (req:Request, res:Response)=>{
    try {
        const response = await createTheatreService(req.body);
        const userId = (req as any).id as string;
        successResponseBody.data = response;
        successResponseBody.message = "Theatre created successfully";
        await sendEmailService(userId,"Theatre Created",`your theatre is created successfully`)
        return res.status(201).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 442){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const deleteTheatreController = async (req:Request, res:Response)=>{
    const {theatreId} = req.params
    try {
        const response = await deleteTheatreService(theatreId as string);
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getTheatreController = async (req:Request, res:Response)=>{
    const {theatreId} = req.params
    try {
        const response = await getTheatreService(theatreId as string);
        
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getAllTheatresController = async (req:Request,res:Response)=>{
    try {
        const response = await getAllTheatresService(req.query);
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
        
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const updateTheatreController = async (req:Request, res:Response)=>{
    const {theatreId} = req.params
    try {
        const response = await updateTheatreService(theatreId as string,req.body);
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const updateMoviesInTheatreController = async (req:Request,res:Response)=>{
    const {theatreId} = req.params
    const {movieIds,insert} = req.body
    try {
        const response = await updateMoviesInTheatreService(theatreId as string,movieIds as ObjectId[],insert as boolean);
        
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getMoviesInTheatreController = async (req:Request,res:Response)=>{
    try {
        const movies = await getMoviesInTheatre(req.params.theatreId as string);
        
        successResponseBody.data = movies;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const checkMovieInTheatreController = async (req:Request,res:Response)=>{
    try {
        const {theatreId,movieId} = req.params;
        const response = await checkMovieInTheatre(theatreId as string, movieId as string);
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}