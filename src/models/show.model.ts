import mongoose from "mongoose"

const showSchema = new mongoose.Schema({
    theatreId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"theatre"
    },
    movieId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"movie"
    },
    timing:{
        type:String,
        required:true
    },
    noOfSeats:{
        type:Number,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    format:{
        type:String
    }
    
    
},{timestamps:true})

const Show = mongoose.model("show",showSchema)
export default Show