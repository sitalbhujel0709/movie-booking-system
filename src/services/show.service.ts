import Show from "../models/show.model";

interface createShowDTO {
    theatreId:string;
    movieId:string;
    timing:string;
    noOfSeats:number;
    price:number;
    format?:string;
}

export const createShowService = async(data:createShowDTO)=>{
    try {
        const show = await Show.create(data);
        return show;        
    } catch (error:any) {
        if(error.name === "ValidationError"){
            let err: any = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message
            })
            console.error(error);
            throw {err, code:442}
        }
        console.log(error);
        throw error
    }
}

export const getShowsService = async (data:{theatreId:string,movieId:string})=>{
    try {
        let filter:any = {};
        if(data.theatreId){
            filter.theatreId = data.theatreId;
        }
        if(data.movieId){
            filter.movieId = data.movieId;
        }
        const shows = await Show.find(filter);
        if(!shows || shows.length === 0){
            throw {
                err: "No shows found",
                code: 404
            }
        }
        return shows;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const deleteShowService = async (id:string)=>{
    try {
        const response = await Show.findByIdAndDelete(id);
        if(!response){
            throw {
                err:"Show not found",
                code:404
            }
        }
        return response;
    } catch (error:any) {
        console.log(error)
        throw error;
    }
}

export const updateShowService = async (id:string,data:Partial<createShowDTO>) => {
    try {
        const response = await Show.findByIdAndUpdate(id,data,{new:true,runValidators:true})
        if(!response){
            throw {
                err:"Show not found",
                code:404
            }
        }
        return response;
    } catch (error:any) {
        if(error.name === "ValidationError"){
            let err: any = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message
            })
            console.error(error);
            throw {err, code:442}
        }
        console.log(error)
        throw error;
    }
}