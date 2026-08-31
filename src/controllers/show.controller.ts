import type {Request, Response} from "express";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import { createShowService, deleteShowService, getShowsService, updateShowService } from "../services/show.service";


export const createShowController = async (req:Request,res:Response)=> {
    try {
        const response = await createShowService(req.body);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully created the show";
        return res.status(201).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 442){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

export const getShowsController = async (req:Request,res:Response)=> {
    try {
        const {theatreId,movieId} = req.query
        const response = await getShowsService({theatreId:theatreId as string,movieId:movieId as string});
        successResponseBody.data = response;
        successResponseBody.message = "Successfully retrieved the shows";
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

export const deleteShowController = async (req:Request,res:Response)=>{
    try {
        const {id} = req.params;
        const response = await deleteShowService(id as string);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully deleted the show";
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

export const updateShowController = async (req:Request,res:Response) => {
    try {
        const {id} = req.params;
        const response = await updateShowService(id as string,req.body);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully updated the show";
        return res.status(200).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        if(error.code === 442){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}