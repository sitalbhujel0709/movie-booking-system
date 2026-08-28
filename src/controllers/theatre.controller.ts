import { Request, Response } from "express";
import { createTheatreService, deleteTheatreService, getAllTheatresService, getTheatreService, updateTheatreService } from "../services/theatre.service";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import Theatre from "../models/theatre.model";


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
        const response = await getAllTheatresService();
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