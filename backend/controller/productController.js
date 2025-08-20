import {productModel} from "../model/productModel.js"
import cloudinary from 'cloudinary'
export const SaveData =async(req,res)=>{
    try {
      const {title,price,description,brand,category, image}=req.body
      console.log(title,price,description,brand,category,);

      
    if (!image) {
      return res.status(400).json({
        success: false,
        message: 'Image is required',
      });
    }


       // Upload image to Cloudinary
    const uploadedImage = await cloudinary.uploader.upload(image, {
      folder: 'products',
    });


    console.log(uploadedImage);
    

      await productModel.create({title,price,description,brand,category, image: uploadedImage?.url})
     return res.status(201).json({
        success:true,
        message:"Data Saved Successfully"
      })
        
    } catch (error) {
        console.log(error.message);
        res.json({
            success:false,
            message:error.message
        })
        
    }
}

export const getData =async(req,res)=>{
    try {
      
     const allData = await productModel.find()
      res.status(200).json({
        success:true,
        allData
      })
        
    } catch (error) {
        console.log(error.message);
        res.json({
            success:false,
            message:error.message
        })
        
    }
}

export const getSingleProduct =async(req,res)=>{
    try {
      const  {id} = req.params
     const singleProduct = await productModel.findById(id)
      res.status(200).json({
        success:true,
        singleProduct
      })
        
    } catch (error) {
        console.log(error.message);
        res.json({
            success:false,
            message:error.message
        })
        
    }
}

export const deleteData =async(req,res)=>{
try {
  const {id} = req.params
  const findData = await productModel.findById(id)
  if(!findData){
   return res.status(404).json({
      success:false,
      message:"item is not found"

    })
  }
    console.log(findData);
    await findData.deleteOne()
   return res.status(200).json({
      success:true,
      message:"item deleted successFully"
    })
  
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })
  
  
}
}

export const editData =async(req,res)=>{
try {
  const {id} = req.params
  const findData = await productModel.findById(id)
  if(!findData){
   return res.status(404).json({
      success:false,
      message:"item is not found"

    })
  }
    console.log(findData);
    const {title,price,description,brand,category} = req.body
    if(title){
      findData.title =title;
    }
    if(price){
      findData.price =price;
    }
    if(description){
findData.description=description;
    }
    if(brand){
      findData.brand=brand;
    }
    if(category){

    findData.category=category;
    }
    await findData.save()
   return res.status(200).json({
      success:true,
      message:"item updated successFully"
    })
  
} catch (error) {
  console.log(error.message);
  res.json({
    success:false,
    message:error.message
  })
  
  
}
}


