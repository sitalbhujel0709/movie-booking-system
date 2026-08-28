import Theatre from "../models/theatre.model";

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

export const getAllTheatresService = async()=>{
    try {
        const response = await Theatre.find({});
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