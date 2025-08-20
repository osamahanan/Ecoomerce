import axios from 'axios';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [name, setName] = useState("")
  const [emailId, setEmailId] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
const navigate =useNavigate()
  const handleSave = async(e)=>{
    try {
      e.preventDefault()
      const {data} = await axios.post("http://localhost:3000/api/user/signup",{name,emailId,password,confirmPassword})
      console.log(data);
      toast.success(data.message)
      navigate("/")
    } catch (error) {
      console.log(error.message);
      
    }
  }
  return (
    <div className="flex flex-col justify-center sm:h-p-4">
      <div className="max-w-md w-full mx-auto border border-slate-300 rounded-2xl p-8">
        <div className="text-center mb-12">
          <a href="javascript:void(0)">
            <img src="https://readymadeui.com/readymadeui.svg" alt="logo" className="w-40 inline-block" />
          </a>
        </div>

        <form onSubmit={handleSave}>
          <div className="space-y-6">
            {/* Username Field */}
            <div>
              <label className="text-slate-800 text-sm font-medium mb-2 block">Name</label>
              <input
              value={name}
              onChange={(e)=>setName(e.target.value)}
                name="username"
                type="text"
                className="text-slate-800 bg-white border border-slate-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500"
                placeholder="Enter Name"
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="text-slate-800 text-sm font-medium mb-2 block">Email Id</label>
              <input
              value={emailId}
              onChange={(e)=>setEmailId(e.target.value)}
                name="email"
                type="text"
                className="text-slate-800 bg-white border border-slate-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500"
                placeholder="Enter email"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="text-slate-800 text-sm font-medium mb-2 block">Password</label>
              <input
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
                name="password"
                type="password"
                className="text-slate-800 bg-white border border-slate-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500"
                placeholder="Enter password"
              />
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="text-slate-800 text-sm font-medium mb-2 block">Confirm Password</label>
              <input
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
                name="cpassword"
                type="password"
                className="text-slate-800 bg-white border border-slate-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500"
                placeholder="Enter confirm password"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
              />
              <label htmlFor="remember-me" className="text-slate-800 ml-3 block text-sm">
                I accept the
                <a href="javascript:void(0);" className="text-blue-600 font-medium hover:underline ml-1">
                  Terms and Conditions
                </a>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-12">
            <button type="submit" className="w-full py-3 px-4 text-sm tracking-wider font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer">
              Create an account
            </button>
          </div>

          {/* Login Link */}
          <p className="text-slate-800 text-sm mt-6 text-center">
            Already have an account?
            <Link to="/login" className="text-blue-600 font-medium hover:underline ml-1">Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup
