import Movie from "../models/movie.model"


interface CreateMovieDTO  {
    name: string;
  description: string;
  casts: string[];
  trailerUrl: string;
  language?: string;
  releaseDate: string;
  director: string;
  releaseStatus?: "RELEASED" | "UPCOMING";
}

interface QueryType {
    name?: string;
}

const createMovieService  = async (data:CreateMovieDTO)=>{
    try {
        
        return await Movie.create(data);
    } catch (error:any) {
        if(error.name === "ValidationError"){
            let err:any = {}
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message
            })
            console.error(error);
            throw {err, code:442}
        }
        else {
            throw error
        }
    }
}

const deleteMovieService = async (id:string)=>{
    try {
        
        const response =  await Movie.findByIdAndDelete(id);
        if(!response){
            throw {err:"Not able to find the movie",code:404};
        }
        return response;
    } catch (error:any) {
        console.log(error);
        throw error;
    }
}

const getMovieService = async (id:string)=>{
    const movie = await Movie.findById(id);
    if(!movie){
        throw { err: "Not able to find the movie",code:404};
    }
    return movie;
}

const updateMovieService = async (id:string,data:Partial<CreateMovieDTO>)=>{
    try {
        const response =  await Movie.findByIdAndUpdate(id,data,{new:true,runValidators:true});
        if(!response){
            throw {err:"Not able to find the movie",code:404};
        }
        return response
        
    } catch (error:any) {
        if(error.name === "ValidationError"){
            let err: any = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message;
            })
            throw {err:err,code:442};
        } else {
            throw error;
        }
    }
}

const fetchMoviesService = async (filter:any)=>{
    try {
        let query:QueryType = {};
        if(filter.name){
            query.name = filter.name;
        }
        const movies =  await Movie.find(query)
        if(!movies || movies.length === 0){
            throw { err: "Not able to find the queries movies",code:404};
        }
        return movies;
    } catch (error:any) {
        console.log(error);
        throw error;
    }
}

export{
    createMovieService,
    deleteMovieService,
    getMovieService,
    updateMovieService,
    fetchMoviesService
}