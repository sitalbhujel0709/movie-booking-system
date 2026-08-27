import express from "express"
import movieRouter from "./routes/movie.route";

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use(`/mba/api/v1`,movieRouter)

export default app