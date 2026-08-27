import { NextFunction, Request, Response } from "express";

const BadRequestResponse = {
    success: false,
    err:"",
    data:{},
    message:"Malformed Request | Bad Request"
}

const validateMovieCreateRequest = (req:Request,res:Response,next:NextFunction)=>{
    const {name,description,casts,trailerUrl,language,releaseDate,director,releaseStatus} = req.body;

    if(!name){
        BadRequestResponse.message = "Name is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!description){
        BadRequestResponse.message = "Description is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!casts){
        BadRequestResponse.message = "Casts are required";
        return res.status(400).json(BadRequestResponse);
    }

    if(casts.length === 0){
        BadRequestResponse.message = "At least one cast is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!trailerUrl){
        BadRequestResponse.message = "Trailer URL is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!language){
        BadRequestResponse.message = "Language is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!releaseDate){
        BadRequestResponse.message = "Release Date is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!director){
        BadRequestResponse.message = "Director is required";
        return res.status(400).json(BadRequestResponse);
    }

    if(!releaseStatus){
        BadRequestResponse.message = "Release Status is required";
        return res.status(400).json(BadRequestResponse);
    }
    next()
}

export {
    validateMovieCreateRequest
}