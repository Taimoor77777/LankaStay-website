import React from "react";
import { Link } from "react-router-dom";

export default function DetailsTwo() {
  return (
    <section className="container my-20">
      <div className="grid grid-cols-1 2xl:grid-cols-[60%_40%]">
        <div className="flex flex-col gap-6 w-[90%] ">
          <h1 className="text-[min(5vw,26px)] text-[#152c5b] font-[500]">
            About the place
          </h1>
          <p className="text-[#b0b0b0] text-[min(3.5vw,20px)]">
            Minimal techno is a minimalist subgenre of techno music. It is
            characterized by a stripped-down aesthetic that exploits the use of
            repetition and understated development. Minimal techno is thought to
            have been originally developed in the early 1990s by Detroit-based
            producers Robert Hood and Daniel Bell.
          </p>
          <p className="text-[#b0b0b0] text-[min(4vw,20px)]">
            Such trends saw the demise of the soul-infused techno that typified
            the original Detroit sound. Robert Hood has noted that he and Daniel
            Bell both realized something was missing from techno in the
            post-rave era.
          </p>
        </div>
        <div className=" flex flex-col justify-center items-center 2xl:items-start gap-2 border rounded-[20px] 2xl:px-[150px] py-[40px] w-full md:w-[60%] 2xl:w-full mt-10 2xl:mt-0 md:mx-auto 2xl:mx-0">
          <p className="text-[min(5vw,26px)] text-[#152c5b] font-[500]">
            Start Booking
          </p>
          <p className="text-[#b0b0b0]  text-[min(7vw,40px)]">
            <span className="text-[#1abc9c] ">$200</span> per Day
          </p>
          <Link to = "/booking1" className="flex justify-center w-full">
          <button className=" text-[min(3vw,20px)] bg shadow-xl text-white py-2 px-4 rounded-[7px] w-[35%] 2xl:w-full mt-12 ">
            Book Now!
          </button>
          </Link>
        </div>
      </div>
      <div className="pt-24 grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-y-8 xl:grid-cols-8 w-full justify-between  text-[#b0b0b0]">
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_bedroom.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">1</span> bedroom
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_livingroom.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">1</span> living room
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_bedroom (1).png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">1</span> bathroom
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_diningroom 1.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">1</span> dining room
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_wifi 1.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">10</span> mbps
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_ac 1.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">7</span> unit ready
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_kulkas.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">1</span> refrigerator
          </p>
        </div>
        <div className="flex flex-col gap-2 items-center xl:items-start">
          <img src="ic_tv.png" alt="" />
          <p>
            <span className="font-[400] text-[#152c5b]">2</span> television
          </p>
        </div>
      </div>
    </section>
  );
}
