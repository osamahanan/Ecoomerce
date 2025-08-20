import React from "react";
import { Navbar } from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ProductDetail } from "./ProductDetail";
import { About } from "./About";
import Home from "./Home";
import Contact from "./components/Contact";
import { LogIn } from "lucide-react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Cart from "./cart";
import ProductPage from "./productPage";
import AddProducts from "./components/AddProducts";
import ManageProduct from "./components/manage_product";
import EditProduct from "./components/EditProduct";
import OrderCheckOut from "./orderCheckOut";
function App() {


  return (
    <>
      <Router>
        <Navbar />

        {/* <ProductDetail /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/add-product" element={<AddProducts />} />
          <Route path="/Manage_product" element={<ManageProduct />} />
          <Route path="/checkout" element={<OrderCheckOut />} />
          <Route path="/edit/:id" element={<EditProduct />} />
          <Route path="/product/:id" element={<ProductDetail />} />

        </Routes>
      </Router>



    </>
  );
}

export default App;
