import React from 'react';
import { ShoppingCart, Phone } from "lucide-react";
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-[#0c1a2b] text-white px-4 py-6 flex items-center justify-between overflow-hidden">
      
      {/* Left - Links */}
      <div className="flex space-x-6 text-sm">
        <Link to={"/"} className="hover:text-gray-300">Home</Link>
        <Link to="/product" className="hover:text-gray-300">Products</Link>
        <Link to="/about" className="hover:text-gray-300">About</Link>
        <Link to="/contact" className="hover:text-gray-300">Contact Us</Link>
        <Link to="/Manage_product" className="hover:text-gray-300">Manage Products</Link>
        <Link to="/checkout" className="hover:text-gray-300">Order CheckOut</Link>


      </div>
      

      {/* Center - Modern Marquee */}
      <div className="w-[40%] overflow-hidden whitespace-nowrap hidden md:block">
        <div className="inline-block animate-marquee">
          <p className="mr-8 font-semibold text-sm">
            Other Cities Delivery TIME WILL BE 4 TO 5 WORKING DAYS | Pakistan Largest Furniture | WithIn Lahore Provide The Same Day Delivery
          </p>
        </div>
      </div>

      {/* Right - Contact */}
      <div className="flex items-center space-x-4 text-sm">
  <div className="relative">
    <Link to="/cart" className="hover:text-gray-300">
      <ShoppingCart className="w-5 h-5" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {totalItems}
        </span>
      )}
    </Link>
  </div>

  <Link to="/login" className="hover:text-gray-300">Login</Link>
  <div className="flex items-center space-x-1">
    <Link to="/add-product">Add Product</Link>
  </div>
</div>

    </nav>
  );
};
