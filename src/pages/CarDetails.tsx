
import MainLayout from '../components/layout/MainLayout'
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router";
import { BiCheckCircle } from "react-icons/bi";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { FaUserFriends } from "react-icons/fa";
import { BsFuelPump } from "react-icons/bs";
import { FaCarSide } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";

const CarDetails = () => {


const { id } = useParams();

const [car, setCar] = useState(null);

useEffect(() => {
  const getCar = async () => {
    try {
      const res = await fetch(
        "https://carrental-server.greatstack.in/api/user/cars",
      );

      const data = await res.json();

      const selectedCar = data.cars.find((item) => item._id === id);

      setCar(selectedCar);
    } catch (error) {
      console.log(error);
    }
  };

  getCar();
}, [id]);

if (!car) {
  return (
    <MainLayout>
      <div className="text-center py-20 text-xl">
        Loading...
      </div>
    </MainLayout>
  );
}
  return (
    <MainLayout>
      <section className="px-10 py-10 flex flex-col bg-white">
        <Link to="/cars">
          <p className="text-[16px] flex items-center gap-1 text-gray-500 font-medium pb-5">
            <FiArrowLeft />
            Back to all cars
          </p>
        </Link>
        <img
          src={car.image}
          alt={car.brand}
          className="w-full h-[330px] object-cover rounded-xl shadow-lg"
        />

        <h1 className="text-[30px] font-bold mt-6">
          {car.brand} {car.model}
        </h1>

        <p className="text-gray-500 font-medium pb-6  text-lg border-b border-b-gray-300">
          {car.category} • {car.year}
        </p>

        <div className="grid grid-cols-2 gap-4 py-5">
          <div className="bg-gray-100 rounded-[15px] p-5 flex flex-col items-center gap-2">
            <FaUserFriends className="text-xl text-gray-500" />
            <p>{car.seating_capacity} Seats</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-5 flex flex-col items-center gap-2">
            <BsFuelPump className="text-xl text-gray-500" />
            <p>{car.fuel_type}</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-5 flex flex-col items-center gap-2">
            <FaCarSide className="text-xl text-gray-500" />
            <p>{car.transmission}</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-5 flex flex-col items-center gap-2">
            <IoLocationOutline className="text-xl text-gray-500" />
            <p>{car.location}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-[20px] font-medium">Description</h2>
          <p className="text-[16px] text-gray-500">{car.description}</p>
        </div>
        <div className="flex flex-col gap-2 pt-5">
          <h2 className="text-[20px] font-medium">Features</h2>
          <p className="text-[16px] text-gray-500 flex gap-2 items-center">
            <BiCheckCircle className="text-blue-500" />
            360 Camera
          </p>
          <p className="text-[16px] text-gray-500 flex gap-2 items-center">
            <BiCheckCircle className="text-blue-500" />
            Bluetooth
          </p>
          <p className="text-[16px] text-gray-500 flex gap-2 items-center">
            <BiCheckCircle className="text-blue-500" />
            GPS
          </p>
          <p className="text-[16px] text-gray-500 flex gap-2 items-center">
            <BiCheckCircle className="text-blue-500" />
            Heated Seats
          </p>
          <p className="text-[16px] text-gray-500 flex gap-2 items-center">
            <BiCheckCircle className="text-blue-500" />
            Rear View Mirror
          </p>
        </div>
        <form className="flex flex-col shadow-lg px-5 py-5 rounded-[20px] mt-10">
          <div className="flex justify-between items-center border-b py-4 border-b-gray-300">
            <h3 className="text-[24px] font-bold">${car.pricePerDay}</h3>
            <p className="text-[14px] text-gray-400 font-medium ">per day</p>
          </div>
          <div className="flex flex-col items-center gap-5 pt-5">
            <div className="flex flex-col w-full text-gray-500 gap-2 font-medium">
              <label>Pick-up Date</label>
              <input
                type="date"
                className="text-[14px] text-gray-500 border border-gray-400 py-2 px-2 rounded-[10px]"
              />
            </div>
            <div className="flex flex-col w-full text-gray-500   gap-2 font-medium">
              <label>Return Date</label>
              <input
                type="date"
                className="text-[14px] text-gray-500 border border-gray-400 py-2 px-2 rounded-[10px]"
              />
            </div>
            <div className="flex justify-center items-center gap-2 text-white bg-blue-600 w-full px-6 py-3 font-medium rounded-[15px]">
              <button>Book Now</button>
            </div>
            <p className='text-[13px] text-gray-400 font-medium'>No credit card required to reserve</p>
          </div>
        </form>
      </section>
    </MainLayout>
  );
}

export default CarDetails