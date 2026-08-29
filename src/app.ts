import express from "express"
import movieRouter from "./routes/movie.route";
import theatreRouter from "./routes/theatre.route";
import mongoose from "mongoose";

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

mongoose.set("debug",true)

app.use(`/mba/api/v1/movies`,movieRouter)
app.use(`/mba/api/v1/theatres`,theatreRouter)

export default app