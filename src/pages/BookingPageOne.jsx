import { Link } from "react-router-dom";
import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function BookingPageOne() {
  const [days, setDays] = useState(2);
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;

  const dateInputRef = useRef(null);

  const handleIncrement = () => setDays((prev) => prev + 1);
  const handleDecrement = () => setDays((prev) => (prev > 1 ? prev - 1 : 1));

  const openCalendar = () => {
    // Focuses the hidden input inside DatePicker → opens the popup
    if (dateInputRef.current) {
      dateInputRef.current.setFocus();
    }
  };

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
            <div>
              <img src="item (1).png" alt="" className="w-[55px]" />
            </div>
            <div>
              <img src="item.png" alt="" className="w-[55px]" />
            </div>
          </div>
          <hr className="absolute top-[50%] w-full z-10 border-[1.7px]" />
        </div>

        <div className="flex flex-col items-center my-20">
          <h1 className="text-[min(7vw,43px)] text-[#152c5b] font-[700]">
            Booking Information
          </h1>
          <p className="text-[#b0b0b0] text-[min(4vw,23px)]">
            Please fill up the blank fields below
          </p>
        </div>

        <div className="container grid grid-cols-1 xl:grid-cols-2">
          <div className=" mr-0 xl:mr-[100px] ">
            <img
              src="pic.png"
              alt=""
              className="w-full h-[380px] object-cover rounded-[30px]"
            />
            <div className="flex justify-between mt-6 ">
              <p className="text-[min(4.5vw,26px)] text-[#152c5b]">
                Blue Origin Fams
              </p>
              <p className="text-[#b0b0b0] text-[min(3.5vw,20px)]">
                Galle, Sri Lanka
              </p>
            </div>
          </div>
          <div className="pl-0 xl:pl-[100px] w-[100%] xl:w-[80%] 2xl:w-[60%] border-l-0 xl:border-l-2 flex flex-col items-center mt-16 xl:mt-0">
            <p className="text-[18px] mb-4">How long will you stay?</p>
            <div className="flex justify-between items-center bg-slate-200 rounded-[12px] w-[80%] sm:w-[45%] xl:w-full">
              <button
                onClick={handleDecrement}
                className="text-white text-[28px] font-[600] bg-[#e74c3c] w-[50px] h-[50px] rounded-[12px]"
              >
                -
              </button>
              <p className="text-[18px] text-[#152c5b] ">{days} Days</p>
              <button
                onClick={handleIncrement}
                className="text-white text-[28px] font-[600] bg-[#1abc9c] w-[50px] h-[50px] rounded-[12px]"
              >
                +
              </button>
            </div>
            <p className="text-[18px] mt-9 mb-4">Pick a Date</p>
            <div className="flex items-center justify-between bg-slate-200 rounded-[12px] w-[80%] sm:w-[45%] xl:w-full">
              <button
              onClick={openCalendar} 
              className="text-white px-[10px]  bg-[#152c5b] w-[50px] h-[50px] rounded-[12px]">
                <img src="ic_calendar.png" alt="" />
              </button>
              <div className="flex items-center justify-between pl-[15px] sm:pl-0">
              <DatePicker
                selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => setDateRange(update)}
              isClearable
              placeholderText="Select date range"
              className="bg-transparent mr-[45px] outline-none text-[#152c5b] cursor-pointer w-full "
              popperPlacement="bottom-start"
              ref={dateInputRef}   // <- attach to the actual input
              />
              </div>
            </div>
            
            <p className="text-[#b0b0b0] text-[min(7vw,31px)] mt-20 w-[85%] xl:w-full text-center">
              You will pay <span className="text-[#152c5b]">$400 USD</span> per{" "}
              <span className="text-[#152c5b]">2 Days</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col my-14">
          <Link to="/booking2" className="flex justify-center">
          <button className="text-[min(5vw,20px)] bg shadow-xl  text-white py-3 px-4 rounded-[7px] w-[45%] 2xl:w-[25%] mt-12 mx-auto">
            Book Now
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
