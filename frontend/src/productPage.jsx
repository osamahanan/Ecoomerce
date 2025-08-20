import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductPage = () => {

    const [products, setProducts] = useState([])
    const getAllProducts = async()=>{
        try {
           let {data} = await axios.get("http://localhost:3000/api/data/get")
            setProducts(data?.allData)
            console.log(data);
            
            console.log(products);
            
        } catch (error) {
            console.log(error);
        } 
    }

    useEffect(() => {
     getAllProducts()
    }, [])
    
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products?.map((product) => (
          <Link
            to={`/product/${product._id}`}
            key={product?._id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={product?.image}
              alt={product?.title}
              className="w-full h-48 object-cover mb-2 rounded"
            />
            {product?.title.length > 25 ? product?.title.slice(0, 25) + "..." : product?.title}
            <p className="text-yellow-600 font-bold">{product?.price}</p>
            <p className="line-through text-gray-400">{product.price * 0.15}</p>
            <p className="text-green-600">{product.price - 20}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
