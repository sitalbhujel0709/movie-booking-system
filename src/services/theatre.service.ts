import mongoose, { ObjectId } from "mongoose";
import Theatre from "../models/theatre.model";
import Movie from "../models/movie.model";

interface createTheatreDTO {
    name: string;
    description?: string;
    city: string;
    pincode: string;
    address?: string;

}

export const createTheatreService = async (data: createTheatreDTO) => {
    try {
        const response = await Theatre.create(data);
        return response;
    } catch (error: any) {
        if (error.name === "ValidationError") {
            let err: any = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message
            })
            console.error(error);
            return {err, code:442}
        }
        else {
            throw error
        }
    }
}

export const deleteTheatreService = async (id: string) => {
    try {
        const response = await Theatre.findByIdAndDelete(id);
        if(!response){
            return {
                err: "No theatre found with this id",
                code: 404
            }
        }
        return response;
    } catch (error: any) {
        console.log(error);
        throw error;
    }
}

export const getTheatreService = async (id: string) => {
    try {
        const response = await Theatre.findById(id);
        if(!response){
            return {
                err: "No theatre found with this id",
                code: 404
            }
        }
        return response;
    } catch (error: any) {
        console.log(error);
        throw error;
    }
}

export const getAllTheatresService = async(data:any)=>{
    try {
        let query:any = {};
        let pagination:any = {};
        if(data && data.city){
            query.city = data.city;
        }
        if(data && data.pincode){
            query.pincode = data.pincode;
        }
        if(data && data.name){
            query.name = data.name;
        }
        if(data && data.limit){
            pagination.limit = Number(data.limit)
        }
        if(data && data.skip){
            let perPage = (data.perPage) ? data.perPage : 5
            pagination.skip = Number(data.skip)*Number(perPage)
        }
        if(data && data.movieId){
            query.movies = {$all:data.movieId}
        }
        const response = await Theatre.find(query,{},pagination);
        return response;
    } catch (error:any) {
        console.log(error);
        throw error;
    }
}

export const updateTheatreService = async (id:string,data:Partial<createTheatreDTO>)=>{
    try {
        const response = await Theatre.findByIdAndUpdate(id,data,{new:true,runValidators:true});
        if(!response){
            return {
                err: "No theatre found with this id",
                code: 404
            }
        }
        return response;
    } catch (error:any) {
        console.log(error);
        throw error;
    }
}

export const updateMoviesInTheatreService = async (theatreId:string,movieId:ObjectId[],insert:boolean)=>{
    try {
        const theatre = await Theatre.findById(theatreId);
        if(!theatre){
            return {
                err: "No theatre found with this id",
                code: 404
            }
        }
        if(insert){
            const existingIds = new Set(theatre.movies.map((id)=>id.toString()));
            for(const id of movieId){
                existingIds.add(id.toString());
            }
            theatre.movies = Array.from(existingIds).map((id)=>new mongoose.Types.ObjectId(id));
        } else {
            const idsToRemove = new Set(movieId.map((id)=>id.toString()));
            theatre.movies = theatre.movies.filter((id)=>!idsToRemove.has(id.toString()));
        }
        await theatre.save();
        return theatre;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const getMoviesInTheatre = async (id:string)=>{
    try {
        const theatre = await Theatre.findById(id,{name:1,movies:1,address:1}).populate("movies")
        if(!theatre){
            return {
                err: "No theatre found with this id",
                code: 404
            }
        }
        return theatre;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const checkMovieInTheatre = async (theatreId:string,movieId:string)=>{
    try {
        let response = await Theatre.findById(theatreId);
        if(!response){
            return{
                err:"No theatre found with this id",
                code:404
            }
        }
        return response?.movies.indexOf(new mongoose.Types.ObjectId(movieId)) !== -1
    } catch (error) {
        console.error(error)
        throw error;
    }
}