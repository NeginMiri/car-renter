import { CiSearch } from "react-icons/ci";

import { useState } from "react";
import { useNavigate } from "react-router";
const Hearo = () => {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  return (
    <>
      <section className="flex flex-col  items-center px-5 py-5 gap-10">
        <h1 className="text-[35px] font-bold">Luxury cars on Rent</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();

            navigate(
              `/cars?location=${location}&pickup=${pickupDate}&return=${returnDate}`,
            );
          }}
          className="grid grid-cols-1 p-4 w-full bg-white rounded-[15px] shadow-lg gap-8"
        >
          <div className="flex flex-col items-start gap-2 font-medium">
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="border-none"
            >
              <option value="">Pickup Location</option>
              <option value="New York">New York</option>
              <option value="Los Angeles">Los Angeles</option>
              <option value="Houston">Houston</option>
              <option value="Chicago">Chicago</option>
            </select>
            <p className="px-1 text-[14px] text-gray-500">
              Please select location
            </p>
          </div>

          <div className="flex flex-col w-fit  gap-2 font-medium">
            <label>Pick-up Date</label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="text-[14px] text-gray-500"
            />
          </div>
          <div className="flex flex-col w-fit  gap-2 font-medium">
            <label>Return Date</label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="text-[14px] text-gray-500"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 text-white bg-blue-600 w-fit px-6 py-2 font-medium rounded-[20px]"
          >
            <CiSearch />
            Search
          </button>
        </form>

        <img src="./public/car.png" className="py-8" />
      </section>
    </>
  );
};

export default Hearo;
