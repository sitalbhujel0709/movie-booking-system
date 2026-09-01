import axios from "axios";
import User from "../models/user.model";

export const sendEmailService = async (userId:string,subject:string,content:string)=>{
    try {
        const user = await User.findById(userId);
        if(!user){
            throw {
                err: "User not found",
                code: 404
            }
        }
        await axios.post(`${process.env.NOTIFICATION_SERVICE}/ticket`,{
            subject,
            content,
            recipient:user.email
        })
        
    } catch (error) {
        console.log(error)
    }
}

