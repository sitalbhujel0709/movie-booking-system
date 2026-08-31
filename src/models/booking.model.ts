import mongoose from "mongoose";
import { BOOKING_STATUS } from "../utils/constants";

const bookingSchema = new mongoose.Schema({
    theatreId:{
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Theatre"
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    movieId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Movie"
    },
    timing:{
        type:String,
        required:true
    },
    noOfSeats:{
        type:Number,
        required:true
    },
    totalCosts:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        required:true,
        enum:{
            values:[BOOKING_STATUS.inProcess,BOOKING_STATUS.cancelled,BOOKING_STATUS.success],
            message:"Please provide valid status"
        },
        default:BOOKING_STATUS.inProcess
    }
    
    
},{timestamps:true})

const Booking = mongoose.model("Booking",bookingSchema)

export default Booking