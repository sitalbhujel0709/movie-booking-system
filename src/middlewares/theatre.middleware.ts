import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

const badRequestResponse = {
    success: false,
    message: "Malformed Request | Bad Request",
    err: "",
    data: {}
}


export const validateTheatreCreateRequest = (req: Request, res: Response, next: NextFunction) => {
    const { name, description, city, pincode, address } = req.body;

    if (!name) {
        badRequestResponse.message = "Name is required";
        return res.status(400).json(badRequestResponse);
    }   

    if (!city) {
        badRequestResponse.message = "City is required";
        return res.status(400).json(badRequestResponse);
    }

    if (!pincode) {
        badRequestResponse.message = "Pincode is required";
        return res.status(400).json(badRequestResponse);
    }

    if (pincode.length !== 6) {
        badRequestResponse.message = "Pincode must be of length 6";
        return res.status(400).json(badRequestResponse);
    }

    next();
}

export const validateUpdateMovies = async (req:Request,res:Response,next:NextFunction)=>{
   
        const {movieIds,insert} = req.body;
        if (!movieIds || !Array.isArray(movieIds) || movieIds.length === 0) {
        badRequestResponse.message = "Movies is required as an array";
        return res.status(400).json(badRequestResponse);
    }

    for (const id of movieIds) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            badRequestResponse.message = "Invalid movieId found";
            return res.status(400).json(badRequestResponse);
        }
    }

    if (typeof insert !== "boolean") {
        badRequestResponse.message = "Insert must be a boolean";
        return res.status(400).json(badRequestResponse);
    }

    next();
}