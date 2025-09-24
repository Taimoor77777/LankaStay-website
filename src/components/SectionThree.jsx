import React from "react";

export default function SectionThree() {
  const hotels = [
    {
      id: 1,
      image: "pic (5).png",
      title: "Shangri-La",
      location: "Colombo, Sri Lanka",
      isPopular: true,
    },
    {
      id: 2,
      image: "Rectangle 3.png",
      title: "Top View",
      location: "Hikkaduwa, Sri Lanka",
      isPopular: false,
    },
    {
      id: 3,
      image: "Rectangle 3 (1).png",
      title: "Green Villa",
      location: "Kandy, Sri Lanka",
      isPopular: false,
    },
    {
      id: 4,
      image: "pic (6).png",
      title: "Wodden Pit",
      location: "Ambalangoda, Sri Lanka",
      isPopular: false,
    },
    {
      id: 5,
      image: "Rectangle 3 (2).png",
      title: "Boutiqe",
      location: "Kandy, Sri Lanka",
      isPopular: false,
    },
    {
      id: 6,
      image: "pic (7).png",
      title: "Modern",
      location: "Nuwereliya, Sri Lanka",
      isPopular: false,
    },
    {
      id: 7,
      image: "pic (8).png",
      title: "Silver Rain",
      location: "Dehiwala, Sri  Lanka",
      isPopular: false,
    },
    {
      id: 8,
      image: "pic (9).png",
      title: "Cashville",
      location: "Ampara, Sri Lanka",
      isPopular: true,
    },
  ];
  return (
    
      
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 my-[80px] md:my-[150px]">
        {hotels.map((hotel, i) => (
          <div
            className={`relative  group `}
            key={i}
          >
            {/* Image Container */}
            <div className="relative rounded-[30px] overflow-hidden h-48 mb-3">
              <img
                src={hotel.image}
                alt={hotel.title}
                className="w-full h-full object-cover "
              />

              {/* Popular Choice Badge */}
              {hotel.isPopular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-7 py-2 rounded-bl-xl text-[15px] font-[300]">
                  <span className="font-[500]">Popular</span> Choice
                </div>
              )}

              {/* Hover Overlay */}
              
            </div>

            {/* Content */}
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                {hotel.title}
              </h3>
              <p className="text-sm text-gray-500">{hotel.location}</p>
            </div>
          </div>
        ))}
      </div>
      

  );
}
