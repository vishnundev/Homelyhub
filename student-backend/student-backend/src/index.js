// src/index.js

// dotenv is no longer needed here, it's handled by the start script

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './utils/db.js';
import userRouter from './routes/userRoutes.js';
import propertyRouter from './routes/propertyRouter.js';
import bookingRouter from './routes/bookingRouter.js';
import globalErrorHandler from './controllers/errorController.js';

const app = express();

app.use(cors({
    origin: process.env.ORIGIN_ACCESS_URL,
    credentials: true,
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());

const port = process.env.PORT || 8001;

// Connect to Database
connectDB();

// API Routes
app.use('/api/v1/rent/user', userRouter);
app.use('/api/v1/rent/listing', propertyRouter);
app.use('/api/v1/rent/user/booking', bookingRouter);

// Global Error Handler
app.use(globalErrorHandler);

app.listen(port, () => {
    console.log(`App running on port: ${port}`);
});