import React from "react";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <section className="w-[95%] mx-auto grid grid-cols-1 xl:grid-cols-2  h-[100vh]">
      <div className="w-full h-[100%] xl:flex items-center hidden">
        <div className="hero-bg w-full border h-[85%] my-auto ">
          <div className="h-[80%] flex justify-center items-center bg-slate-200 m-[100px] bg-opacity-70 rounded-[50px]">
            <p className="xl:text-[80px] 2xl:text-[100px] w-full text-center">
              <span className="text-blue-700">Lanka</span>Stay.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full h-[100%] flex items-center justify-center">
        <div className="w-[80%] xl:w-[60%] h-[85%] flex flex-col items-center justify-center ">
          <h1 className="text-[min(7vw,43px)] text-[#152c5b] font-[700] mb-[100px] mt-20 xl:mt-0">
            Login Account
          </h1>
          <div className="flex flex-col gap-3 w-full  text-[min(4vw,25px)]">
            <label htmlFor="">Username</label>
            <input
              type="text"
              placeholder="Username"
              className="bg-slate-100 p-3 rounded-[10px] text-[#b0b0b0] text-[min(4vw,21px)] border-[3px]"
            />
          </div>
          <div className="flex flex-col mt-4 xl:mt-10 gap-3 w-full mb-[50px] xl:mb-[100px]  text-[min(4vw,25px)]">
            <label htmlFor="">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="6+ characters"
                className="bg-slate-100 p-3 rounded-[10px] text-[#b0b0b0] text-[min(4vw,21px)] border-[3px] w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-[93%] top-[30%] "
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <p className="text-[min(4vw,16px)]">By signing up you agree to <span className="text-blue-700">terms and conditions</span> at zoho.</p>

          
          <Link to="/loginsuccess" className="w-full flex justify-center">
            <button className="text-[min(5vw,24px)] bg shadow-xl  text-white py-4 px-6 rounded-[7px] w-full mt-4 mx-auto">
              Login
            </button>
          </Link>
          <Link to="/booking3" className=" flex justify-center">
          <button className="text-[min(5vw,24px)]  text-[#b0b0b0] rounded-[7px] mt-4 mb-6 mx-auto underline ">
            Create Account
          </button></Link>
          
        
        </div>
      </div>
    </section>
  );
}
