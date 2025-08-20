import axios from 'axios';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const OrderCheckOut = () => {
  const [country, setCountry] = useState('');
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:3000/api/data/save", {
        country,
        fullName,
        city,
        address,
        postalCode,
      });
      console.log(data);
      toast.success(data.message);
      navigate("/");
    } catch (error) {
      console.error("Error:", error.response?.data?.message || error.message);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-white sm:px-8 px-4 py-6">
      <div className="max-w-screen-xl max-md:max-w-xl mx-auto">
        {/* Stepper */}
        <div className="flex items-start mb-16">
          <div className="w-full">
            <div className="flex items-center w-full">
              <div className="w-8 h-8 shrink-0 mx-[-1px] bg-blue-600 p-1.5 flex items-center justify-center rounded-full">
                <span className="text-sm text-white font-semibold">1</span>
              </div>
              <div className="w-full h-[3px] mx-4 rounded-lg bg-blue-600" />
            </div>
            <div className="mt-2 mr-4">
              <h6 className="text-sm font-semibold text-slate-900">Cart</h6>
            </div>
          </div>
          <div className="w-full">
            <div className="flex items-center w-full">
              <div className="w-8 h-8 shrink-0 mx-[-1px] bg-blue-600 p-1.5 flex items-center justify-center rounded-full">
                <span className="text-sm text-white font-semibold">2</span>
              </div>
              <div className="w-full h-[3px] mx-4 rounded-lg bg-slate-300" />
            </div>
            <div className="mt-2 mr-4">
              <h6 className="text-sm font-semibold text-slate-900">Checkout</h6>
            </div>
          </div>
          <div>
            <div className="flex items-center">
              <div className="w-8 h-8 shrink-0 mx-[-1px] bg-slate-300 p-1.5 flex items-center justify-center rounded-full">
                <span className="text-sm text-white font-semibold">3</span>
              </div>
            </div>
            <div className="mt-2">
              <h6 className="text-sm font-semibold text-slate-400">Order</h6>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 lg:gap-x-12">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <div>
                <h2 className="text-xl text-slate-900 font-semibold mb-6">Delivery Details</h2>
                <div className="grid lg:grid-cols-2 gap-y-6 gap-x-4">
                  <div className="lg:col-span-2">
                    <label className="text-sm text-slate-900 font-medium block mb-2">Full Name</label>
                    <input
                      value={fullName}
                      type="text"
                      placeholder="Enter Full Name"
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <label className="text-sm text-slate-900 font-medium block mb-2">Address</label>
                    <input
                      value={address}
                      type="text"
                      placeholder="Enter Address"
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">City</label>
                    <input
                      value={city}
                      type="text"
                      placeholder="Enter City"
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">Postal Code</label>
                    <input
                      value={postalCode}
                      type="text"
                      placeholder="Enter Postal Code"
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                      onChange={(e) => setPostalCode(e.target.value)}
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <label className="text-sm text-slate-900 font-medium block mb-2">Country</label>
                    <input
                      value={country}
                      type="text"
                      placeholder="Enter Country"
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                      onChange={(e) => setCountry(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="mt-12">
                <h2 className="text-xl text-slate-900 font-semibold mb-6">Payment</h2>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="bg-gray-100 p-4 rounded-md border border-gray-300 max-w-sm">
                    <div className="flex items-center">
                      <input type="radio" name="paymentMethod" value="Card" className="w-5 h-5 cursor-pointer" id="card" defaultChecked />
                      <label htmlFor="card" className="ml-4 flex gap-2 cursor-pointer">
                        <img src="https://readymadeui.com/images/visa.webp" className="w-12" alt="card1" />
                        <img src="https://readymadeui.com/images/american-express.webp" className="w-12" alt="card2" />
                        <img src="https://readymadeui.com/images/master.webp" className="w-12" alt="card3" />
                      </label>
                    </div>
                    <p className="mt-4 text-sm text-slate-500 font-medium">Pay with your debit or credit card</p>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-md border border-gray-300 max-w-sm">
                    <div className="flex items-center">
                      <input type="radio" name="paymentMethod" value="Cash on Delivery" className="w-5 h-5 cursor-pointer" id="cod" />
                      <label htmlFor="cod" className="ml-4 flex gap-2 cursor-pointer">
                        <span className="text-sm text-slate-900 font-medium">Cash on Delivery</span>
                      </label>
                    </div>
                    <p className="mt-4 text-sm text-slate-500 font-medium">Pay with cash upon delivery</p>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mt-12 max-w-md">
                <p className="text-slate-900 text-sm font-medium mb-2">Do you have a promo code?</p>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                  />
                  <button
                    type="button"
                    className="flex items-center justify-center font-medium tracking-wide bg-blue-600 hover:bg-blue-700 px-4 py-2.5 rounded-md text-sm text-white cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="space-y-4 mt-8">
                <button type="submit" className="rounded-md px-4 py-2.5 w-full text-sm font-medium tracking-wide bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
                  Complete Purchase
                </button>
                <button type="button" className="rounded-md px-4 py-2.5 w-full text-sm font-medium tracking-wide bg-gray-100 hover:bg-gray-200 border border-gray-300 text-slate-900 cursor-pointer">
                  Continue Shopping
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="relative">
            <h2 className="text-xl text-slate-900 font-semibold mb-6">Order Summary</h2>
            <ul className="text-slate-500 font-medium space-y-4">
              <li className="flex flex-wrap gap-4 text-sm">Subtotal <span className="ml-auto font-semibold text-slate-900">$72.00</span></li>
              <li className="flex flex-wrap gap-4 text-sm">Discount <span className="ml-auto font-semibold text-slate-900">$0.00</span></li>
              <li className="flex flex-wrap gap-4 text-sm">Shipping <span className="ml-auto font-semibold text-slate-900">$6.00</span></li>
              <li className="flex flex-wrap gap-4 text-sm">Tax <span className="ml-auto font-semibold text-slate-900">$5.00</span></li>
              <hr className="border-slate-300" />
              <li className="flex flex-wrap gap-4 text-[15px] font-semibold text-slate-900">Total <span className="ml-auto">$83.00</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCheckOut;
