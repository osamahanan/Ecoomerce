import axios from 'axios';
import React from 'react';
import { useState,useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
const ManageProduct = () => {
    const [manageData, setData] = useState([])
    const getAllData =async()=>{
        try {
           const {data} = await axios.get("http://localhost:3000/api/data/get") 
           setData(data?.allData)
           console.log(data);
           
        } catch (error) {
          console.log(error);
            
        }
    }
    useEffect(() => {
      getAllData()
    }, [])

const handleDelete =async(id)=>{
    try {
      const {data} = await axios.delete(`http://localhost:3000/api/data/${id}`)
      console.log(data);
         toast.message(data?.message)
    } catch (error) {
        console.log(error);
        
    }
    
    
    
getAllData()
}
    
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th className="p-4">
              <div className="flex items-center">
                <input id="checkbox-all-search" type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm" />
                <label htmlFor="checkbox-all-search" className="sr-only">checkbox</label>
              </div>
            </th>
            <th className="px-6 py-3">Product name</th>
            <th className="px-6 py-3">Brand</th>
            <th className="px-6 py-3">Category</th>
            <th className="px-6 py-3">Price</th>
            <th className="px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
    {
        manageData?.map((product)=>(
                  <tr key={product?._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
            <td className="w-4 p-4">
              <div className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm" />
              </div>
            </td>
            <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-white">{product?.title}</th>
            <td className="px-6 py-4">{product?.brand}</td>
            <td className="px-6 py-4">{product?.category}</td>
            <td className="px-6 py-4">Rs.{product?.price}</td>
            <td className="flex items-center px-6 py-4">
              <Link to={`/edit/${product?._id}`} className=" font-medium text-blue-600 dark:text-blue-500 hover:underline cursor-pointer">Edit</Link>
              <button onClick={()=>handleDelete(product?._id)} className="font-medium text-red-600 dark:text-red-500 hover:underline ms-3">Remove</button>
            </td>
          </tr>
        ))
    }
          {/* Repeat for other products with only these columns: Product name, Category, Price, Action */}
        </tbody>
      </table>
    </div>
  );
};

export default ManageProduct;
