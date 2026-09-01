import mongoose from "mongoose";

const DB_URL = process.env.NODE_ENV === "development" ? process.env.DB_URL : process.env.PROD_DB_URL;

export const connectToDB = async () => {
    try {
        await mongoose.connect(DB_URL!)
        console.log(`Connected to MongoDB`)
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}