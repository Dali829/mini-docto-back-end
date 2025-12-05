import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoute from "./routes/auth.js";
import CrenauRoute from "./routes/crenau.js";
import AppointmentRoute from "./routes/appointment.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.js";


const app = express();
dotenv.config();

const connect = async () => {
    try {
        await mongoose.connect(process.env.MONGO);
        console.log("connected to mongoDB");
    } catch (error) {
        throw error;
    }
};

mongoose.connection.on("disconnected", () => {
    console.log("mongoDB disconnected!");
});

mongoose.connection.on("connected", () => {
    console.log("mongoDB connected!");
});


const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];

    app.use(cors({
      origin: allowedOrigins,
      credentials: true
    }));



app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.json());




app.use("/api/auth", authRoute);
app.use("/api/crenau", CrenauRoute);
app.use("/api/appointment", AppointmentRoute);
app.use("/api/users", userRoutes);



// error handler
app.use((err, req, res, next) => {
    const errorStatus = err.status || 500;
    const errorMessage = err.message || "Something went wrong!";
    return res.status(errorStatus).json({
        success: false,
        status: errorStatus,
        message: errorMessage,
        stack: err.stack,
    });
});

app.listen(8800, () => {
    connect();
    console.log("connected to backend");
});
