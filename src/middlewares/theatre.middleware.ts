import type { NextFunction, Request, Response } from "express";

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
