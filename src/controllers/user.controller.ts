import type { Request,Response } from "express";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";
import { updateUserRoleOrStatus } from "../services/user.service";


export const updateUserRoleOrStatusController = async (req:Request,res:Response)=>{
    try {
        const {id} = req.params;
        const {userRole,userStatus} = req.body;
        const response = await updateUserRoleOrStatus({
            id:id as string,
            userRole,
            userStatus
        })
        successResponseBody.data = response;
        successResponseBody.message = "User role or status updated successfully";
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