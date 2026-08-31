import express from "express"
import movieRouter from "./routes/movie.route";
import theatreRouter from "./routes/theatre.route";
import mongoose from "mongoose";
import authRouter from "./routes/auth.route";
import userRouter from "./routes/user.route";
import bookingRouter from "./routes/booking.route";
import showRouter from "./routes/show.route";
import paymentRouter from "./routes/payment.route";

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

mongoose.set("debug",true)

app.use(`/mba/api/v1/movies`,movieRouter)
app.use(`/mba/api/v1/theatres`,theatreRouter)
app.use(`/mba/api/v1/auth`,authRouter)
app.use(`/mba/api/v1/users`,userRouter)
app.use(`/mba/api/v1/booking`,bookingRouter)
app.use(`/mba/api/v1/show`,showRouter)
app.use(`/mba/api/v1/payment`,paymentRouter)

export default app