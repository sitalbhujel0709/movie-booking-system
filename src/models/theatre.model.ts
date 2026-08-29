import mongoose from "mongoose"

interface ITheatre {
    name: string;
    description: string;
    city: string;
    pincode: string;
    address: string;
    movies: mongoose.Types.ObjectId[];
}

const theatreSchema = new mongoose.Schema<ITheatre>({
    name:{
        type: String,
        required:true
    },
    description: String,
    city: {
        type: String,
        required:true
    },
    pincode: {
        type: String,
        required:true
    },
    address: String,
    movies:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:'Movie'
    }
    
},{timestamps:true})

const Theatre = mongoose.model("Theatre",theatreSchema);
export default Theatre;