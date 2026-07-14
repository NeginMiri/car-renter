

const Subscribe = () => {
  return (
    <>
      <section className="flex flex-col items-center gap-2 bg-white px-5 py-20">
        <h1 className="text-[25px] font-bold">Never Miss a Deal!</h1>
        <p className="text-center text-[14px] text-gray-500 font-medium">
          Subscribe to get the latest offers, new arrivals, and exclusive
          discounts
        </p>

        <div className="w-[350px] h-[50px] rounded-[6px] mt-5 border pl-3  border-gray-300">
          <input
            type="email"
            placeholder="Enter your email id"
            className="text-gray-400  font-medium py-3 outline-none"
          />
          <button className="bg-blue-600 w-[142px] rounded-tr-[6px] text-white rounded-br-[6px] h-full">
            Subscribe
          </button>
        </div>
      </section>
    </>
  );
}

export default Subscribe