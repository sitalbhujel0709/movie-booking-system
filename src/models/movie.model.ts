import mongoose from "mongoose";

export interface IMovie {
  name: string;
  description: string;
  casts: string[];
  trailerUrl: string;
  language: string;
  releaseDate: string;
  director: string;
  releaseStatus: "RELEASED" | "UPCOMING";
}

const movieSchema = new mongoose.Schema<IMovie>({
    name: {
        type: String,
        required: true,
        minLength:[2,"Minimum 2 character are required for a movie name"]
    },
    description:{
        type:String,
        required: true
    },
    casts: {
        type:[String],
        required: true
    },
    trailerUrl:{
        type: String,
        required: true
    },
    language:{
        type: String,
        required:true,
        default: "English"
    },
    releaseDate: {
        type: String,
        required: true
    },
    director: {
        type: String,
        required: true
    },
    releaseStatus: {
        type: String,
        required: true,
        enum: ["UPCOMING","RELEASED"],
        default: "UPCOMING"
    }
},{timestamps:true})

const Movie = mongoose.model("Movie",movieSchema)
export default Movie