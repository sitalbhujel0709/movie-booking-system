import Booking from "../models/booking.model";
import Payment from "../models/payment.model";
import Show from "../models/show.model";
import User from "../models/user.model";
import { BOOKING_STATUS, PAYMENT_STATUS, USER_ROLE } from "../utils/constants";

interface createPaymentDTO {
    bookingId:string;
    amount:number;
}

export const createPaymentService = async (data:createPaymentDTO)=>{
    try {
        const booking = await Booking.findById(data.bookingId);
        console.log(booking)
        const show = await Show.findOne({
            movieId:booking?.movieId,
            theatreId: booking?.theatreId,
            timing: booking?.timing
        })
        if(!booking){
            throw {
                err: "No booking found with this id",
                code: 404
            }
        }
        if(booking.status === BOOKING_STATUS.success){
            throw {
                err:'booking already done',
                code:403
            }
        }
        if(!show){
            throw {
                err: "Show not found",
                code: 404
            }
        }
        let bookingTime = booking.createdAt;
        let currentTime = new Date();
        let minutes = Math.floor((Number(currentTime) - Number(bookingTime))/(60 * 1000));
        if(minutes > 5){
            booking.status = BOOKING_STATUS.cancelled;
            await booking.save();
            return booking;
        }
        const payment = await Payment.create({
            bookingId:data.bookingId,
            amount:data.amount
        });
        if(payment.amount !== booking.totalCosts!){
            payment.status = PAYMENT_STATUS.failed

        }
        if(!payment || payment.status === PAYMENT_STATUS.failed){
            booking.status = BOOKING_STATUS.cancelled;
            await booking.save();
            return booking;
        }
        booking.status = BOOKING_STATUS.success;
        payment.status = PAYMENT_STATUS.success;
        show.noOfSeats -= booking.noOfSeats;
        await show.save();
        await booking.save();
        await payment.save();

        return booking.populate("movieId theatreId");
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const getPaymentById = async (id:string)=>{
    try {
        const payment = await Payment.findById(id).populate("bookingId");
        if(!payment){
            throw {
                err:"Payment not found",
                code:404
            }
        }
        return payment;
    } catch (error:any) {
        console.log(error);
        throw error;
    }
}

export const getAllPaymentsByUser = async (userId:string)=>{
    try {
        const user= await User.findById(userId);
        if(!user){
            throw {
                err:"User not found",
                code:404
            }
        }
        let filter:any = {};
        if(user.userRole !== USER_ROLE.admin){
            filter[userId] = userId;
        }
        const bookings = await Booking.find(filter,{_id:1});
        const bookingIds = bookings.map((booking)=>booking._id);
        const payments = await Payment.find({bookingId:{$in:bookingIds}}).populate("bookingId");
        return payments;
    } catch (error) {
        console.log(error);
        throw error
    }
}