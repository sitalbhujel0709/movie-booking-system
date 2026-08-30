import type { Request, Response } from "express";
import { createUser, resetPasswordService, signinService } from "../services/user.service";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import jwt from 'jsonwebtoken'

export const signUpController = async (req:Request,res:Response)=> {
    try {
        const response = await createUser(req.body);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully registered user"
        return res.status(201).json(successResponseBody)

    } catch (error:any) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const signInController = async (req:Request,res:Response) => {
    try {
        const response = await signinService(req.body);
        const token = jwt.sign({id:response.id,email:response.email,role:response.userRole},process.env.SECRET_KEY!,{
            expiresIn:"1d"
        })
        successResponseBody.data = {
            email: response.email,
            userRole: response.userRole,
            userStatus: response.userStatus,
            token:token

        };
        successResponseBody.message = "Successfully signed in user"
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.err){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const resetPasswordController = async (req:Request,res:Response) => {
    try {
        const {password,newPassword} = req.body;
        const id = (req as any).id
        const response = await resetPasswordService({
            id,
            password,
            newPassword
        });
        successResponseBody.data = response;
        successResponseBody.message = "Successfully reset password"
        return res.status(200).json(successResponseBody)
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}
