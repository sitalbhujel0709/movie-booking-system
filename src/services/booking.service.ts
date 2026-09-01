import mongoose from "mongoose";
import Booking from "../models/booking.model"
import Show from "../models/show.model";

interface CreateBookingDTO {
    userId:string;
    theatreId:string;
    movieId:string;
    timing:string;
    noOfSeats:number;
    totalCosts?:number;
    status: "IN_PROCESS" | "CANCELLED" | "SUCCESS"
}
export const createBookingService = async (data:CreateBookingDTO)=>{
try {
    const show = await Show.findOne({
        movieId:data.movieId,
        theatreId:data.theatreId,
        timing:data.timing
    });
    if(!show){
        throw {
            err: "Show not found",
            code: 404
        }
    }
    if(show.noOfSeats < data.noOfSeats){
        throw {
            err: "No of seats are not available",
            code: 400
        }
    }
    data.totalCosts = data.noOfSeats * show.price
    const response = await Booking.create(data);
    return response
} catch (error:any) {
    console.log(error)
    if(error.name === "ValidationError"){
        let err:any = {};
        Object.keys(error.errors).forEach((key:string)=>{
            err[key] = error.errors[key].message
        })
        throw {
            err:err,
            code:422
        }
    }
    throw error;
}
}

export const updateBookingService = async (bookingId:string,data:Partial<CreateBookingDTO>)=>{
    try {
        const response = await Booking.findByIdAndUpdate(bookingId,data,{new:true,runValidators:true});
        if(!response){
            throw{err:"Booking not found",code:404}
        }
        return response;
    } catch (error:any) {
        console.log(error);
        if(error.name === "ValidationError"){
            let err:any = {};
            Object.keys(error.errors).forEach(key=>{
                err[key]=error.errors[key].message
            })
            throw { err:err, code:442}
        }
        throw error
    }

}

export const getBookings = async (data:{userId:string})=>{
    try {
        const bookings = await Booking.find({
            userId:data.userId
        });
        if(!bookings || bookings.length === 0){
            throw {
                err: "Bookings not found",
                code: 404
            }
        }

        return bookings;
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const getAllBookings = async ()=>{
    try {
        const bookings = await Booking.find({});
        if(!bookings || bookings.length === 0){
            throw {
                err: "Bookings not found"
            }
        }    
        return bookings    
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const getBookingById = async (id:string,userId:string) => {
    try {
        const booking = await Booking.findById(id);
        if(!booking){
            throw {
                err: "Booking not found",
                code: 404
            }
        }
        if(!booking.userId.equals(new mongoose.Types.ObjectId(userId))){
            throw {
                err: "Unauthorized",
                code: 403
            }
        }
        return booking;
    } catch (error:any) {
        if(error.code === 403){
            throw {err:"Unauthorized",code:403};
        }
        throw error
    }
}