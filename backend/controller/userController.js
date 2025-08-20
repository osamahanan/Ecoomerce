import { UserModel } from "../model/userModel.js";

export const userSave =async(req,res)=>{
try {
   console.log(req.body);
   const {name,emailId,password} = req.body
   await UserModel.create({name,emailId,password})
   res.status(201).json({
    success:true,
    message:"User Registered Successfully"
   })
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })
  
    
}
}

export const getUsers =async(req,res)=>{
try {
   
   const userData = await UserModel.find()
   

   res.status(201).json({
    success:true,
    userData
   })
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })
    
}
}

export const getSingleUser =async(req,res)=>{
try {
   const {userId} = req.params
   const userData = await UserModel.findById(userId)
   

   res.status(201).json({
    success:true,
    userData
   })
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })
    
}
}

export const deleteUser =async(req,res)=>{
try {
  const {userId} =req.params
  const userData = await UserModel.findById(userId)
  if(!userData){
   return res.status(404).json({
      success:false,
message:"User Not Found With This Id"
    })
  }
  console.log(error);
  
await UserModel.deleteOne({_id:userId})
return res.status(200).json({
  success:true,
  message:"User Deleted Successfully "
})
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })
}
}

export const editUser =async(req,res)=>{
try {
  const {userId} = req.params
const userData = await UserModel.findById(userId)
 if(!userData){
  return res.status(404).json({
    success:false,
    message:"User Not Found"
  })

 }
 console.log(userData);
  const {name,emailId,password} = req.body
  if(name){
      userData.name =name
  }
  if(emailId){
    userData.emailId = emailId
  }
  if(password){
    userData.password= password
  }
  await userData.save()
  
  return res.status(200).json({
    success:true,
    message:"Data Updated Successfully"
  })
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })  
  
}
}


