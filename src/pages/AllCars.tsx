import MainLayout from "../components/layout/MainLayout";
import { CiSearch } from "react-icons/ci";
import { CiFilter } from "react-icons/ci";
import { useEffect, useState } from "react";
import { FaUserFriends } from "react-icons/fa";
import { BsFuelPump } from "react-icons/bs";
import { FaCarSide } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { Link, useSearchParams } from "react-router";

const AllCars = () => {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
const [searchParams] = useSearchParams();

const location = searchParams.get("location");
useEffect(() => {
  const getCars = async () => {
    try {
      const res = await fetch(
        "https://carrental-server.greatstack.in/api/user/cars",
      );

      const data = await res.json();

      let filteredCars = data.cars;

      if (location) {
        filteredCars = filteredCars.filter((car) => car.location === location);
      }

      setCars(filteredCars);
    } catch (error) {
      console.log(error);
    }
  };

  getCars();
}, [location]);
const filteredCars = cars.filter((car) => {
  const text = search.toLowerCase();

  return (
    car.brand.toLowerCase().includes(text) ||
    car.model.toLowerCase().includes(text) ||
    car.category.toLowerCase().includes(text) ||
    car.fuel_type.toLowerCase().includes(text) ||
    car.transmission.toLowerCase().includes(text) ||
    car.location.toLowerCase().includes(text)
  );
});
  return (
    <MainLayout>
      <section className="flex flex-col items-center px-5 py-20 gap-4">
        <h1 className="text-[35px] font-bold">Available Cars</h1>
        <p className="text-center text-[14px] text-gray-500 font-medium">
          Browse our selection of premium vehicles available for your next
          adventure
        </p>

        <div className="flex w-full justify-between bg-white shadow-lg px-4 items-center py-3 rounded-[25px] gap-4">
          <CiSearch className="text-[20px] text-gray-700" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by make, model, or features"
            className="text-[14px] text-gray-500 w-full outline-none"
          />
          <CiFilter className="text-[20px] text-gray-700" />
        </div>
      </section>

      <section className="px-5 pb-20 bg-white py-10">
        <p className="text-[16px] text-gray-500 font-medium pb-5">
          Showing {filteredCars.length} Cars
        </p>
        {location && (
          <p className="text-blue-600 font-medium mb-4">
            Location : {location}
          </p>
        )}
        <div className="grid gap-8">
          {filteredCars.map((car) => (
            <Link key={car._id} to={`/cars/${car._id}`} className="block">
              <div className="bg-white rounded-[10px] shadow-md overflow-hidden">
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
                    ${car.pricePerDay}
                    <span className="text-gray-400"> / day</span>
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
            </Link>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}

export default AllCars