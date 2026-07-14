
import { FaStar } from "react-icons/fa";
const Customers = () => {
  return (
    <>
      <section className="bg-white px-5 py-20 text-center flex flex-col gap-2 items-center justify-center">
        <h1 className="text-[35px] font-bold">
          What Our <br /> Customers Say
        </h1>
        <p className="text-center text-[14px] text-gray-500 font-medium">
          Discover why discerning travelers choose StayVenture for their luxury
          accommodations around the world.
        </p>
      </section>
      <div className="flex flex-col gap-5 w-full px-5 bg-white">
        <div className="bg-white p-6  rounded-[15px] shadow-lg gap-2">
          <div className="flex gap-3 items-center ">
            <img src="./public/1.png" className="w-[48px] h[48px]" />
            <div className="flex flex-col">
              <h1 className="text-[20px] font-medium">Emma Rodriguez</h1>
              <p className="text-[16px] text-gray-500 font-medium">
                Barcelona, Spain
              </p>
            </div>
          </div>
          <div className="flex gap-1 text-blue-500 py-5">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <p className="text-[16px] text-gray-500">
            I've rented cars from various companies, but the experience with
            CarRental was exceptional.
          </p>
        </div>

        <div className="bg-white p-6  rounded-[15px] shadow-lg gap-2">
          <div className="flex gap-3 items-center ">
            <img src="./public/2.png" className="w-[48px] h[48px]" />
            <div className="flex flex-col">
              <h1 className="text-[20px] font-medium">John Smith</h1>
              <p className="text-[16px] text-gray-500 font-medium">
                New York, USA
              </p>
            </div>
          </div>
          <div className="flex gap-1 text-blue-500 py-5">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <p className="text-[16px] text-gray-500">
            CarRental made my trip so much easier. The car was delivered right
            to my door, and the customer service was fantastic!
          </p>
        </div>

        <div className="bg-white p-6  rounded-[15px] shadow-lg gap-2">
          <div className="flex gap-3 items-center ">
            <img src="./public/1.png" className="w-[48px] h[48px]" />
            <div className="flex flex-col">
              <h1 className="text-[20px] font-medium">Ava Johnson</h1>
              <p className="text-[16px] text-gray-500 font-medium">
                Sydney, Australia
              </p>
            </div>
          </div>
          <div className="flex gap-1 text-blue-500 py-5">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <p className="text-[16px] text-gray-500">
            I highly recommend CarRental! Their fleet is amazing, and I always
            feel like I'm getting the best deal with excellent service.
          </p>
        </div>
      </div>
    </>
  );
}

export default Customers