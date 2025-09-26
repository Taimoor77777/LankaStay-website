import React from "react";
import { Link } from "react-router-dom";

export default function BookingPageThree() {
  return (
    <>
      <div className="border-b">
        <nav className="container py-4 flex justify-center">
          <p className="text-[30px]">
            <span className="text-blue-700">Lanka</span>Stay.
          </p>
        </nav>
      </div>
      <section className="w-full mt-24 flex flex-col ">
        <div className=" flex justify-center w-[70%] md:w-[50%] xl:w-[23%] mx-auto relative">
          <div className="flex w-full  justify-between z-20">
            <div className="relative  w-[60px] ">
              <img src="Ellipse 4.png" alt="" className="w-[55px]" />
              <img
                src="Vector 18.png"
                alt=""
                className="absolute top-[30%] left-[23%]"
              />
            </div>
            <div className="relative  w-[60px] ">
              <img src="Ellipse 4.png" alt="" className="w-[55px]" />
              <img
                src="Vector 18.png"
                alt=""
                className="absolute top-[30%] left-[23%]"
              />
            </div>
            <div className="relative  w-[60px] ">
              <img src="Ellipse 4.png" alt="" className="w-[55px]" />
              <img
                src="Vector 18.png"
                alt=""
                className="absolute top-[30%] left-[23%]"
              />
            </div>
          </div>
          <hr className="absolute top-[50%] w-full z-10 border-[1.7px]" />
        </div>

        <div className="flex flex-col items-center my-20">
          <h1 className="text-[min(7vw,43px)] text-[#152c5b] font-[700]">
            Yayy! Payment Completed
          </h1>
        </div>

        <div className="container  flex justify-center ">
          <img src="Group 1 1.png" alt="" className="w-[500px]" />
        </div>

        <div className="flex flex-col items-center mx-auto py-[100px]">
          <p className="color text-[min(4vw,27px)]">
            Please check your email & phone Message.
          </p>
          <p className="color text-[min(4vw,27px)] mb-[100px]">
            We have sent all the
            Information
          </p>
          <Link to="/" >
          <p className="text-[#b0b0b0] text-[min(4vw,23px)]">Go to Dashboard</p>
          </Link>
        </div>
      </section>
    </>
  );
}
