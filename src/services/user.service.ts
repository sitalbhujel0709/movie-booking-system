import User from "../models/user.model";
import { USER_ROLE, USER_STATUS } from "../utils/constants";

interface CreateUserDTO {
    name:string,
    email:string,
    password:string,
    userRole?:string,
    userStatus?:string
}


export const createUser = async (data:CreateUserDTO)=>{
    try {
        if(!data.userRole || data.userRole === USER_ROLE.customer){
            if(data.userStatus && data.userStatus !== USER_STATUS.approved){
                return{
                    err:"Customer cannot be created without being approved",
                    code:400
                }
            }
        }
        if(data.userRole && data.userRole !== USER_ROLE.customer){
            data.userStatus = USER_STATUS.pending
        }
        const user = await User.create(data);
        return user
    } catch (error:any) {
        console.log(error);
        if(error.name === 'ValidationError'){
            let err:any = {};
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message
            })
            throw {
                err:err,
                code:422
            }
        }
        throw error
        
    }
}

export const signinService = async(data:Pick<CreateUserDTO,"email" | "password">)=>{
    try {
        const {
            email,
            password
        } = data;
        const user = await User.findOne({email});
        if(!user){
            throw {
                err:"user with this email doesn't exist",
                code:404
            }
        }
        const isValidPassword = await user.isValidPassword(password);
        console.log(isValidPassword);
        if(!isValidPassword){
            throw {
                err:"invalid password",
                code:401
            }
        }
        return user
        
        
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const getUserById = async (id:string)=>{
    try {
        const user = await User.findById(id);
        if(!user){
            throw{
                err:"user not found",
                code:404
            }
        }
        return user;
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const resetPasswordService = async (data:{
    id:string,
    password:string,
    newPassword:string
})=>{
    try {
        const user = await User.findById(data.id);
        if(!user){
            throw{
                err:"user not found",
                code:404
            }
        }        
        const isValidPassword = await user.isValidPassword(data.password);
        if(!isValidPassword){
            throw{
                err:"invalid password",
                code:401
            }
        }
        user.password = data.newPassword;
        await user.save();
        return user
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const updateUserRoleOrStatus = async (data:{
    id:string,
    userRole?:string,
    userStatus?:string
})=>{
    try {
        let updateQuery:any = {};
        if(data.userRole){
            updateQuery.userRole = data.userRole;
        }
        if(data.userStatus){
            updateQuery.userStatus = data.userStatus;
        }
        const user = await User.findByIdAndUpdate(data.id,updateQuery,{new:true,runValidators:true});
        if(!user){
            throw{
                err:"user not found",
                code:404
            }
        }
        return user
    } catch (error:any) {
        console.log(error);
        if(error.name === 'ValidationError'){
            let err:any = {};
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message
            })
            throw {
                err:err,
                code:422
            }
        }
        throw error
    }
}