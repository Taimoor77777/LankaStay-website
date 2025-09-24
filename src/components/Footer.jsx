import React from "react";

export default function Footer() {
  return (
    <>
    <div className="border-t-2">
    <section className="container flex flex-col md:flex-row justify-between gap-y-6 py-8 md:py-16 ">
      <div className="">
        <p className="text-[30px] mb-2 md:mb-4">
          <span className="text-blue-700">Lanka</span>Stay.
        </p>
        <p className="w-[300px] text-[#b0b0b0]">We kaboom your beauty holiday instantly and memorable.</p>
      </div>
      <div className="mt-4 mr-20">
        <p className="text-[19px]">Become hotel Owner</p>
        <button className=" text-[15px] bg shadow-xl text-white py-2 px-6 rounded-[7px] mt-2 md:mt-5  ">
            Register Now
          </button>
      </div>
    </section>
    </div>
    <section className="bg-blue-700 text-center text-white py-1 md:py-2 text-[13px] md:text-[16px]">
        Copyright 2024 • All rights reserved • Salman Faris
    </section>
    </>
  );
}
