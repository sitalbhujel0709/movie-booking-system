import type { Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken"
import { errorResponseBody } from "../utils/responseBody";
import { getUserById } from "../services/user.service";
import { USER_ROLE, USER_STATUS } from "../utils/constants";

export const validateAuthRequest = async (req:Request,res:Response,next:NextFunction)=>{
    const {name,email,password} = req.body;
    if(!email || !password || !name){
        errorResponseBody.err = "Email and password and name are required"
        return res.status(400).json(errorResponseBody)
    }
    next();
}

export const validateSignInRequest = async (req:Request,res:Response,next:NextFunction)=> {
    const {email,password} = req.body;
    if(!email || !password){
        errorResponseBody.err = "Email and password are required"
        return res.status(400).json(errorResponseBody)
    }
    next();
}
export const validateResetPasswordRequest = async (req:Request,res:Response,next:NextFunction)=> {
    const {password,newPassword} = req.body;
    if(!password || !newPassword){
        errorResponseBody.err = "Password and new password are required"
        return res.status(400).json(errorResponseBody)
    }
    next();
}

export const validateUpdateRoleOrStatusRequest = async (req:Request,res:Response,next:NextFunction)=> {
    const {userRole,userStatus} = req.body;
    if(!userRole && !userStatus){
        errorResponseBody.err = "User role or user status is required"
        return res.status(400).json(errorResponseBody)
    }
    next();
}
export const isAuthenticated = async (req:Request,res:Response,next:NextFunction)=> {
    try {
        const token = req.headers["x-access-token"] as string;
        if(!token){
            errorResponseBody.err = "No token provided"
            return res.status(403).json(errorResponseBody)
        }
        const response = jwt.verify(token,process.env.SECRET_KEY as string) as jwt.JwtPayload & { id: string };

        if(!response || !response.id){
            errorResponseBody.err = "Invalid token"
            return res.status(403).json(errorResponseBody)
        }
        const user = await getUserById(response.id);
        (req as any).id = user.id
        next();
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = "User not found"
            return res.status(404).json(errorResponseBody)
        }
        if(error.name === "JsonWebTokenError"){
            errorResponseBody.err = error.message
            return res.status(401).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const isAdmin = async (req:Request,res:Response,next:NextFunction) => {
    try{
        const id = (req as any).id;
        const user = await getUserById(id);
        if(user.userRole !== USER_ROLE.admin && user.userStatus !== USER_STATUS.approved){
            errorResponseBody.err = "User is not an admin"
            return res.status(403).json(errorResponseBody)
        }
        next();
    }catch(error:any){
        if(error.code === 404){
            errorResponseBody.err = "User not found"
            return res.status(404).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const isClient = async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const id = (req as any).id;
        const user = await getUserById(id);
        if(user.userRole !== USER_ROLE.client && user.userStatus !== USER_STATUS.approved){
            errorResponseBody.err = "User is not a client"
            return res.status(403).json(errorResponseBody)
        }
        next();
    }catch(error:any){
        if(error.code === 404){
            errorResponseBody.err = "User not found"
            return res.status(404).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export const isAdminOrIsClient = async (req:Request,res:Response,next:NextFunction) => {
    try {
        const id = (req as any).id;
        const user = await getUserById(id);
        if(user.userRole !== USER_ROLE.admin || user.userRole !== USER_ROLE.client){
            errorResponseBody.err = "User is not an admin or client"
            return res.status(403).json(errorResponseBody)
        }
        next();
    } catch (error:any) {
        if(error.code === 404){
            errorResponseBody.err = "User not found"
            return res.status(404).json(errorResponseBody)
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}