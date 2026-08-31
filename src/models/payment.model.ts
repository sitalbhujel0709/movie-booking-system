import mongoose from "mongoose";
import { PAYMENT_STATUS } from "../utils/constants";

const paymentSchema = new mongoose.Schema({
    bookingId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Booking",
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:{
            values:[PAYMENT_STATUS.pending,PAYMENT_STATUS.success,PAYMENT_STATUS.failed],
            message:"Please provide valid status",
        },
        required:true,
        default: PAYMENT_STATUS.pending
    }
},{timestamps:true})

const Payment = mongoose.model("Payment",paymentSchema)

export default Payment;