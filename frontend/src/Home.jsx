import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ImageSlider } from "./components/ImageSlider";
import Footer from "./Footer";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [phoneCategoriesProducts, setPhoneCategoriesProducts] = useState([]);

  const HomeProduct = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/data/get");
      setProducts(data?.allData);

      const filterPhones = data?.allData?.filter(
        (Product) => Product?.category?.toLowerCase() === "ajay"
      );
      setPhoneCategoriesProducts(filterPhones);
      console.log("Filtered Phones:", filterPhones);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    HomeProduct();
  }, []);

  return (
    <>
      <ImageSlider />

      {/* Hero Section */}
      <div className="text-center my-10 px-6">
        <h1 className="font-bold text-4xl font-serif mb-2">
          Quality Office Furniture to Match Your Vision
        </h1>
        <p className="text-gray-600 font-serif max-w-2xl mx-auto">
          Transform your workspace with stylish, ergonomic office furniture that boosts productivity and comfort.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-8 mb-10">
        {phoneCategoriesProducts.map((Product) => (
          <Link
            to={`/Product/${Product?._id}`}
            key={Product?._id}
            className="bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-xl transition-shadow"
          >
            <img
              src={Product?.image}
              alt={Product?.title}
              className="w-full h-48 object-contain p-4"
            />
            <div className="p-4">
              <h2 className="font-semibold text-lg">
                {Product?.title?.length > 25
                  ? Product.title.slice(0, 25) + "..."
                  : Product.title}
              </h2>
              <div className="text-yellow-600 font-bold text-md">
                Rs. {Product?.price}
              </div>
              <div className="text-sm text-gray-500 line-through">
                Rs. {Product?.price - 0.2}
              </div>
              <div className="text-sm text-green-600">{Product?.discount}</div>
              <p className="mt-2 text-gray-700 text-sm">
                {Product?.description?.length > 60
                  ? Product.description.slice(0, 60) + "..."
                  : Product.description}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                <span className="font-semibold text-gray-700">Brand:</span>{" "}
                {Product?.brand}
              </p>
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-700">Category:</span>{" "}
                {Product?.category}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* New Products Section */}
      <div className="text-center my-10">
        <h1 className="font-bold text-4xl font-serif mb-2">Discover the Latest Trends</h1>
        <p className="text-gray-600 font-serif max-w-2xl mx-auto mb-8">
          Stay updated with our information and engaging blog posts about modern furniture and fashion in the industry.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-8">
          {products.slice(0,4).map((Product) => (
            <Link
              to={`/Product/${Product?._id}`}
              key={Product?._id}
              className="bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-xl transition-shadow"
            >
              <img
                src={Product?.image}
                alt={Product?.title}
                className="w-full h-48 object-contain p-4"
              />
              <div className="p-4">
                <h2 className="font-semibold text-lg">
                  {Product?.title?.length > 25
                    ? Product.title.slice(0, 25) + "..."
                    : Product.title}
                </h2>
                <div className="text-yellow-600 font-bold text-md">
                  Rs. {Product?.price}
                </div>
                <div className="text-sm text-gray-500 line-through">
                  Rs. {Product?.price - 20}
                </div>
                <div className="text-sm text-green-600">{Product?.discount}</div>

                <p className="text-sm text-gray-500 mt-1">
                  <span className="font-semibold text-gray-700">Brand:</span>{" "}
                  {Product?.brand}
                </p>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-700">Category:</span>{" "}
                  {Product?.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between bg-gray-100 px-8 py-10 rounded-xl mx-6 my-10">
        <div className="lg:w-1/2 mb-6 lg:mb-0">
          <h1 className="text-3xl font-bold font-serif mb-4">
            Enjoy Our Latest Fashion Trends and Style
          </h1>
          <p className="text-gray-700 mb-4">
            High-quality office furniture enhances comfort and productivity, supporting long hours of work with ergonomic design. Durable and stylish, it also elevates the professional atmosphere of any workspace.
            <br /><br />
            Durable office furniture withstands daily use, maintaining its functionality and appearance over time. Investing in quality materials ensures long-term value and reduces the need for frequent replacements.
          </p>
          <button className="bg-yellow-600 text-white px-6 py-2 rounded-full hover:bg-yellow-700 transition">
            Explore More
          </button>
        </div>

        <div className="lg:w-1/2 flex justify-center">
          <img
            src="https://www.relaxchair.pk/latest.jpg"
            alt="Latest Trends"
            className="w-full max-w-md rounded-xl shadow-md"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white px-6 py-10 text-center">
        <h1 className="text-3xl font-bold text-yellow-600 mb-2 font-serif">
          Success History of Our Customer
        </h1>
        <p className="text-gray-600 mb-8 font-serif">
          Emphasize time-saving and use numbers to maximize credibility.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-yellow-600">10x</h1>
            <p className="text-gray-700">Increase in productivity</p>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-yellow-600">300%</h1>
            <p className="text-gray-700">Return on investment</p>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-yellow-600">5k+</h1>
            <p className="text-gray-700">Happy customers</p>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-yellow-600">100+</h1>
            <p className="text-gray-700">5-star reviews</p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
