import React from 'react'

export default function DetailsThree() {
    const hotels = [
    {
      id: 1,
      image: "pic (10).png",
      title: "Green Lake",
      location: "Nature",
      isPopular: false,
    },
    {
      id: 2,
      image: "Rectangle 3 (3).png",
      title: "Dog Clubs",
      location: "Pool",
      isPopular: false,
    },
    {
      id: 3,
      image: "pic (11).png",
      title: "Labour and Wait",
      location: "Shopping",
      isPopular: true,
    },
    {
      id: 4,
      image: "pic (12).png",
      title: "Snorkeling",
      location: "Beach",
      isPopular: false,
    }
    
  ];
  return (
    <>
    <div className='container text-[min(5vw,26px)] text-[#152c5b] font-[500]'>Treasure to Choose</div>
    <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 my-[70px] md:my-[20px] md:mb-[100px]">
      {hotels.map((hotel, i) => (
        <div className={`relative  group `} key={i}>
          <div className="relative rounded-[30px] overflow-hidden h-52 mb-3">
            <img
              src={hotel.image}
              alt={hotel.title}
              className="w-full h-full object-cover "
            />

            {hotel.isPopular && (
              <div className="absolute top-0 right-0 bg-blue-600 text-white px-7 py-2 rounded-bl-xl text-[15px] font-[300]">
                <span className="font-[500]">Popular</span> Choice
              </div>
            )}
          </div>

          <div className="space-y-1">
            <h3 className="text-[min(5vw,26px)] text-[#152c5b] font-[400] group-hover:text-blue-600 transition-colors duration-200">
              {hotel.title}
            </h3>
            <p className="text-[#b0b0b0] text-[min(3vw,20px)]">{hotel.location}</p>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}
