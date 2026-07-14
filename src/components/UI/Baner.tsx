import React from 'react'

const Baner = () => {
  return (
    <>
      <section className="flex flex-col bg-white px-5">
        <div className="flex gap-2 flex-col px-5 pt-6 bg-gradient-to-r rounded-[15px] from-[#0558FE] to-[#A9CFFF] text-white">
          <h2 className="text-[30px] font-bold">Do You Own a Luxury Car?</h2>
          <p className="text-[16px] font-medium">
            Monetize your vehicle effortlessly by listing it on CarRental.
            <br /> We take care of insurance, driver verification and secure
            payments — so you can earn passive income, stress-free.
          </p>
          <button className="px-6 py-2 bg-white text-blue-500 w-fit rounded-[10px] text-[16px] mt-4">
            List your car
          </button>
          <img src="./public/bmw.png" className='py-4' />
        </div>
      </section>
    </>
  );
}

export default Baner