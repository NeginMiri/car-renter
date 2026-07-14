import { useEffect, useState } from "react";
import { FaUserFriends } from "react-icons/fa";
import { FaCarSide } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { BsFuelPump } from "react-icons/bs";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";

const Car = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const getCars = async () => {
      try {
        const res = await fetch(
          "https://carrental-server.greatstack.in/api/user/cars",
        );

        const data = await res.json();

        setCars(data.cars.slice(0, 6));
      } catch (error) {
        console.log(error);
      }
    };

    getCars();
  }, []);

  return (
    <>
      <section className="grid grid-cols-1 bg-white  gap-8 px-5 py-10">
        {cars.map((car) => (
          <div
            key={car._id}
            className="bg-white rounded-[10px] shadow-md overflow-hidden"
          >
            <div className="relative">
              <img
                src={car.image}
                alt={car.brand}
                className="w-full h-52 object-cover"
              />

              <span className="absolute top-3 left-3 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                Available Now
              </span>

              <div className="absolute bottom-3 right-3 bg-black text-white px-4 py-2 rounded-[10px] font-bold">
                ${car.pricePerDay} <span className="text-gray-400">/ day</span>
              </div>
            </div>

            <div className="p-5">
              <h2 className="text-[24px] font-bold">
                {car.brand} {car.model}
              </h2>

              <p className="text-gray-500 mb-5">
                {car.category} • {car.year}
              </p>

              <div className="grid grid-cols-2 gap-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <FaUserFriends />
                  {car.seating_capacity} Seats
                </div>

                <div className="flex items-center gap-2">
                  <BsFuelPump />
                  {car.fuel_type}
                </div>

                <div className="flex items-center gap-2">
                  <FaCarSide />
                  {car.transmission}
                </div>

                <div className="flex items-center gap-2">
                  <IoLocationOutline />
                  {car.location}
                </div>
              </div>
            </div>
          </div>
        ))}

       
      </section>

      <div className="flex justify-center px-5 py-20 bg-white">
        <Link to="/cars">
        <button className="flex items-center gap-2 px-6 py-2 font-medium border border-gray-400 w-fit rounded-[10px]">
          Explore all Car
          <FiArrowRight />
        </button>
        </Link>
      
      </div>
       
    </>
  );
};

export default Car;