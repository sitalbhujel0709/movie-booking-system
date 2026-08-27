import mongoose from "mongoose";

export const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL!)
        console.log(`Connected to MongoDB at ${process.env.DB_NAME}`)
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}