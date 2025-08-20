import mongoose, { model } from "mongoose";

const userSchema = mongoose.Schema({
    name:String,
    emailId:String,
    password:String,
    
})

export const UserModel = mongoose.model("user",userSchema)