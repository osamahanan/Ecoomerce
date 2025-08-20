import mongoose from "mongoose";

 const DataSchema = mongoose.Schema({
    title:String,
    price:Number,
    description:String,
    brand:String,
    category:String,
    image:String
    
})
export const productModel = mongoose.model("product",DataSchema)

