import mongoose from "mongoose";
import bcrypt from "bcrypt"
import { USER_ROLE, USER_STATUS } from "../utils/constants";

interface IUserMethods {
    isValidPassword(password:string):Promise<boolean>
}

interface IUser extends IUserMethods{
    _id:string;
    name:string;
    email:string;
    password:string;
    userRole:string;
    userStatus:string;
}

const userSchema = new mongoose.Schema<IUser,IUserMethods>({
    name:{
        type: String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"please fillup valid email"],
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minLength:6
    },
    userRole:{
        type:String,
        required:true,
        enum:{
            values:[USER_ROLE.customer,USER_ROLE.admin,USER_ROLE.client],
            message:"Please provide valid role"
        },
        default:USER_ROLE.customer
    },
    userStatus:{
        type:String,
        required:true,
        enum:{
            values:[USER_STATUS.approved,USER_STATUS.pending,USER_STATUS.rejected],
            message:"Please provide valid status"
        },
        default: USER_STATUS.approved
    }
    
      
},{timestamps:true})

userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isValidPassword = async function(password:string){
    return await bcrypt.compare(password,this.password)
}

const User = mongoose.model("User",userSchema)
export default User
