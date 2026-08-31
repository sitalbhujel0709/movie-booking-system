import type { Request, Response } from "express";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import { createPaymentService, getAllPaymentsByUser, getPaymentById } from "../services/payment.service";
import { PAYMENT_STATUS } from "../utils/constants";

export const createPaymentController = async (req:Request,res:Response)=>{
    try {
        const response = await createPaymentService(req.body);
        if(response.status === PAYMENT_STATUS.failed){
            errorResponseBody.err = "The payment is failed"
            return res.status(402).json(errorResponseBody)
        }
        successResponseBody.data = response;
        successResponseBody.message = "Successfully created payment";
        return res.status(201).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getPaymentByIdController = async (req:Request,res:Response)=>{
    const {id} = req.params;
    try {
        const response = await getPaymentById(id as string);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched payment";
        return res.status(200).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const getAllPaymentsByUserController = async (req:Request,res:Response)=>{
    try {
        const userId = (req as any).id;
        const response = await getAllPaymentsByUser(userId);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched payments";
        return res.status(200).json(successResponseBody);
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}