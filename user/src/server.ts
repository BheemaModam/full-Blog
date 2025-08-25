import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './utils/connectDB.js';
import authRoutes from './routes/user.js'
// import userRoutes from "./routes/user.js";
dotenv.config()
const app=express();

app.use(express.json());
app.use(cors)
connectDb();



app.use("/api/v1",authRoutes);
const PORT=process.env.PORT;

app.listen(PORT,()=>{
    console.log(`USER_Server is at :${PORT}`);
    
})
