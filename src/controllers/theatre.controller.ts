import { Request, Response } from "express";
import { checkMovieInTheatre, createTheatreService, deleteTheatreService, getAllTheatresService, getMoviesInTheatre, getTheatreService, updateMoviesInTheatreService, updateTheatreService } from "../services/theatre.service";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import Theatre from "../models/theatre.model";
import { ObjectId } from "mongoose";


export const createTheatreController = async (req:Request, res:Response)=>{
    try {
        const response = await createTheatreService(req.body);
        if(response && 'err' in response){
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(201).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const deleteTheatreController = async (req:Request, res:Response)=>{
    const {theatreId} = req.params
    try {
        const response = await deleteTheatreService(theatreId as string);
        if(response && 'err' in response){
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getTheatreController = async (req:Request, res:Response)=>{
    const {theatreId} = req.params
    try {
        const response = await getTheatreService(theatreId as string);
        if(response && 'err' in response){
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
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
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const updateTheatreController = async (req:Request, res:Response)=>{
    const {theatreId} = req.params
    try {
        const response = await updateTheatreService(theatreId as string,req.body);
        if(response && 'err' in response){
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const updateMoviesInTheatreController = async (req:Request,res:Response)=>{
    const {theatreId} = req.params
    const {movieIds,insert} = req.body
    try {
        const response = await updateMoviesInTheatreService(theatreId as string,movieIds as ObjectId[],insert as boolean);
        if(response && 'err' in response){
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getMoviesInTheatreController = async (req:Request,res:Response)=>{
    try {
        const movies = await getMoviesInTheatre(req.params.theatreId as string);
        if(movies && 'err' in movies){
            errorResponseBody.err = (movies as any).err;
            return res.status((movies as any).code).json(errorResponseBody);
        }
        successResponseBody.data = movies;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const checkMovieInTheatreController = async (req:Request,res:Response)=>{
    try {
        const {theatreId,movieId} = req.params;
        const response = await checkMovieInTheatre(theatreId as string, movieId as string);
        if(response && typeof response === 'object' && 'err' in response){
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}