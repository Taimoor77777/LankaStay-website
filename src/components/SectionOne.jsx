import React from "react";

export default function SectionOne() {
  return (
    <>
      <section className="container  grid grid-cols-1 md:grid-cols-2 py-[80px]">
        <div className="flex flex-col justify-center gap-10 items-center text-center md:items-start md:text-start ">
          <h1 className=" text-[min(5.5vw,43px)] w-full 2xl:w-[60%] text-[#152c5b] font-[700]">
            Forget Busy Work, Start Next Vacation
          </h1>
          <p className="text-[min(3.5vw,20px)] w-[80%] 2xl:w-[60%] text-[#b0b0b0]">
            We provide what you need to enjoy your holiday with family. Time to
            make another memorable moments.
          </p>
          <button className=" text-[min(3vw,20px)] bg shadow-xl text-white py-2 px-4 rounded-[7px] w-[35%] 2xl:w-[25%] ">
            Show More
          </button>

          <div className="flex gap-[25px] md:gap-[80px] mt-2 md:mt-24 ">
            <div className="flex flex-col items-center md:items-start">
              <img src="ic_traveler (1) 1.png" alt="" />
              <p className="text-[#b0b0b0] text-[min(3.5vw,20px)]">
                <span className="color">2500</span> Users
              </p>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <img src="ic_treasure 1.png" alt="" />
              <p className="text-[#b0b0b0] text-[min(3.5vw,20px)]">
                <span className="color">2500</span> Users
              </p>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <img src="ic_cities 1.png" alt="" />
              <p className="text-[#b0b0b0] text-[min(3.5vw,20px)]">
                <span className="color">2500</span> Users
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center relative group w-full justify-center translate-x-[-20px] md:translate-x-0  mt-8 md:mt-0 ">
          <div className="relative mx-auto xl:ml-auto w-full mt-10  ">
            <img
              src="frame.png"
              alt="bg image"
              className="absolute right-0 bottom-0 w-[80%] "
            />
            <img
              src="picture.png"
              alt="img"
              className="relative ml-auto right-[7%] mb-[7%] w-[80%]  "
            />
          </div>
        </div>
      </section>
      <section className="container bg-[#eaf1ff] py-6 rounded-[40px] flex flex-wrap items-center justify-center gap-4">
        <div className="w-[80%] md:w-[49%] lg:w-[25%] xl:w-[23%] flex justify-center ">
          <button className="bg-white py-5 px-4 flex gap-4 rounded-[10px] shadow-lg items-center w-[230px]">
            <img src="Frame (1).png" alt="" />
            Check Available
          </button>
        </div>
        <div className="w-[80%] md:w-[49%] lg:w-[25%] xl:w-[23%] flex  justify-center">
          <button className="bg-white py-5 px-4 flex justify-between gap-4 rounded-[10px] shadow-lg items-center w-[230px] ">
            <div className="flex gap-4"><img src="Vector.png" alt="" />
            <p className="">Person</p></div>
            
            <p className="font-[500]">2</p>
            <img src="arrow_back_ios_new.png" alt="" />
          </button>
        </div>
        <div className="w-[80%] md:w-[49%] lg:w-[25%] xl:w-[23%] flex justify-center ">
          <button className="bg-white py-5 px-4 flex gap-4 rounded-[10px] shadow-lg w-[230px] ">
            <img src="add_location_alt.png" alt="" />
            Select Location
          </button>
        </div>
        <div className="w-[80%] md:w-[49%] lg:w-[25%] xl:w-[23%] flex justify-center ">
          <button className="bg bgh shadow-xl font-[500] text-white px-8 py-3 rounded-[10px]  ">
            Search
          </button>
        </div>
      </section>
    </>
  );
}
