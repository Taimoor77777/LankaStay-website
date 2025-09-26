import React from "react";
import { Link } from "react-router-dom";

export default function LoginSuccess() {
  return (
    <section className="h-[100vh] w-full">
      <div className="hero-bg2 h-[100%] w-full flex items-center justify-center">
        <div className=" h-[90%] flex flex-col justify-center items-center bg-slate-200  bg-opacity-95 rounded-[50px] w-full mx-[20px] 2xl:mx-[130px]">
          <p className="text-[min(7vw,55px)] w-full text-center mb-[30px] md:mb-[80px]">
            <span className="text-blue-700">Lanka</span>Stay.
          </p>

          <img src="check_circle.png" alt="" className="w-[80px] lg:w-[100px] 2xl:w-[120px]" />

          <p className="text-[min(6vw,60px)] w-[90%] 2xl:w-full text-center text-blue-700 mt-[50px]">
            Account Created Successfully
          </p>

          <p className="text-[min(4vw,28px)] w-full text-center mt-6 ">
            Please check you email
          </p>

          <Link to="/" className="w-[50%] md:w-[40%] 2xl:w-[20%] flex justify-center mt-[20px] md:mt-[40px] 2xl:mt-[110px]">
            <button className="text-[min(5vw,30px)] bg shadow-xl  text-white py-3 px-4 rounded-[7px] w-full mt-4 mx-auto">
              Book Now
            </button>
          </Link>


        </div>
      </div>
    </section>
  );
}
