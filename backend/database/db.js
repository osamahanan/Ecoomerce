import mongoose from "mongoose";

const connectDb = async()=>{
    try {
        
   console.log("Database_URL:", process.env.Database_URL);

    await  mongoose.connect(process.env.Database_URL)
    console.log("DataBase is connected");
    } catch (error) {
        console.log(error);
        
    } 
}

export default connectDb