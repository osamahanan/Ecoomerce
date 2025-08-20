import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './context/CartContext';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState();
  const { addToCart } = useCart();
  

  const getAllProducts = async () => {
    try {
      let { data } = await axios.get(`http://localhost:3000/api/data/get/${id}`);
      setProduct(data?.singleProduct);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  const handleBuyNow = () => {
    addToCart(product);         
    navigate('/checkout');      
  };

  return (
    <div className="px-6 md:px-20 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Product Image */}
      <div className="flex justify-center items-center">
        <img
          src={product?.image}
          alt="Product"
          className="w-full max-w-md object-contain"
        />
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {product?.title}
        </h1>

        <ul className="space-y-2 text-gray-700 text-base leading-relaxed mb-6 font-bold">
          <li>{product?.description}</li>
        </ul>

        <div className="text-2xl text-yellow-600 font-bold mb-1">PKR {product?.price}</div>
        <div className="text-gray-500 line-through">PKR {product?.price * 1.1}</div>
        <div className="text-green-600 mb-6">Save 30%</div>

        <div className="flex gap-4">
          <button
            onClick={() => addToCart(product)}
            className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-900 transition"
          >
            Add to Cart
          </button>

          <button
            onClick={handleBuyNow}
            className="bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-600 transition"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};
