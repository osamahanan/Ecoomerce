import express from "express"
import connectDb from "./database/db.js"
import DataRoutes from "./routes/Route.js"
import userRoutes from "./routes/userRoute.js"
import orderRoutes from "./routes/orderRoute.js"
import cors from "cors"
import { v2 as cloudinary } from 'cloudinary'
import dotenv from 'dotenv'
const app = express()
const port = 3000

dotenv.config()

cloudinary.config({ 
  cloud_name: 'dcjvfvl1q', 
  api_key: '365238719311189', 
  api_secret: 'QPuR-zXIRGfdWRM2p97KOdOlUFM'
});

app.use(cors({
    origin:["http://localhost:5174","http://localhost:5173"]
}))
app.use(express.json({limit:"50mb"}))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))


connectDb()

app.use("/api",DataRoutes)
app.use("/api",userRoutes)
app.use("/api",orderRoutes)

app.listen(port,()=>{
  console.log(`server is running ${port}`);
   
    
})