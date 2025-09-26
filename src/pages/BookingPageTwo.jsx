import React from "react";
import { Link } from "react-router-dom";

export default function BookingPageTwo() {
  return (
    <>
      <div className="border-b">
        <nav className="container py-4 flex justify-center">
          <p className="text-[30px]">
            <span className="text-blue-700">Lanka</span>Stay.
          </p>
        </nav>
      </div>
      <section className="w-full mt-24 ">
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
            <div>
              <img src="item.png" alt="" className="w-[55px]" />
            </div>
          </div>
          <hr className="absolute top-[50%] w-full z-10 border-[1.7px]" />
        </div>

        <div className="flex flex-col items-center my-20">
          <h1 className="text-[min(7vw,43px)] text-[#152c5b] font-[700]">
            Payment
          </h1>
          <p className="text-[#b0b0b0] text-[min(4vw,23px)]">
            Kindly follow the instructions below
          </p>
        </div>

        <div className="container grid grid-cols-1 xl:grid-cols-2">
          <div className=" mx-[20px] xl:mx-[120px] ">
            <p className="text-[#b0b0b0] text-[min(6vw,31px)] mt-0 xl:mt-10 w-full xl:w-full text-center xl:text-start">
              Transfer LankaStay:
            </p>
            <p className="text-[#b0b0b0] text-[min(6vw,31px)] mt-14 w-full sm:w-[70%]  mx-auto md:w-[80%] xl:w-full text-center xl:text-start">
              2 Days at Blue Origin Fams, Galle, Sri Lanka
            </p>
            <p className="text-[#b0b0b0] text-[min(7vw,31px)] mt-14 w-full  xl:w-full text-center xl:text-start">
              Total:
              <span className="text-[#152c5b]"> $400 USD</span>
            </p>
            <p className="text-[#b0b0b0] text-[min(7vw,31px)] mt-14 w-full xl:w-full text-center xl:text-start">
              Initial Payment:
              <span className="text-[#152c5b]"> $200 USD</span>
            </p>
          </div>
          <div className="pl-0 xl:pl-[100px] w-[90%] sm:w-[70%] xl:w-[80%] 2xl:w-[65%] border-l-0 xl:border-l-2 flex flex-col items-center xl:items-start mt-16 xl:mt-0 gap-12 text-[min(4vw,23px)] mx-auto xl:mx-0">
            <div className="flex flex-col mt-10 gap-2 w-full">
              <label htmlFor="">Card Number</label>
              <input type="number" placeholder="Payment card number" className="bg-slate-100 p-3 rounded-[10px] text-[#b0b0b0] text-[min(4vw,21px)]" />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <label htmlFor="">Bank</label>
              <input type="text" placeholder="Select Bank" className="bg-slate-100 p-3 rounded-[10px] text-[#b0b0b0] text-[min(4vw,21px)]" />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <label htmlFor="">Exp Date</label>
              <input type="number" placeholder="Validation date" className="bg-slate-100 p-3 rounded-[10px] text-[#b0b0b0] text-[min(4vw,21px)]" />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <label htmlFor="">CVV</label>
              <input type="number" placeholder="Beside the card" className="bg-slate-100 p-3 rounded-[10px] text-[#b0b0b0] text-[min(4vw,21px)]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col my-14">
          <Link to="/booking3" className="flex justify-center">
            <button className="text-[min(5vw,20px)] bg shadow-xl  text-white py-3 px-4 rounded-[7px] w-[45%] 2xl:w-[25%] mt-12 mx-auto">
              Pay Now
            </button>
          </Link>
          <button className="text-[min(5vw,20px)] bg-slate-200 shadow-xl text-[#b0b0b0] py-3 px-4 rounded-[7px] w-[45%] 2xl:w-[25%] mt-8 mb-6 mx-auto">
            Cancel
          </button>
        </div>
      </section>
    </>
  );
}
