import React from "react";

export default function Card({ image, title, location, price }) {
  return (
    <div className="relative h-[220px] overflow-hidden rounded-xl shadow-md w-full lg:h-[100%] ">
      <img
        src={image}
        alt={title}
        className=" w-full h-[100%] inset-0 object-cover"
      />

      <div className="absolute top-0 right-0 bg-blue-600 text-white text-lg px-10 py-2 rounded-bl-xl font-[300]">
        <span className="font-[500]">{price}</span> per night
      </div>

      <div className="absolute bottom-0 left-0 p-4 text-white bg-gradient-to-t from-black/60 to-transparent w-full">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm opacity-90">{location}</p>
      </div>
    </div>
  );
}
