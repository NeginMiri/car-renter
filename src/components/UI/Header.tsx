import { useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <section className="flex justify-between items-center px-5 py-5 border-b border-gray-400">
        <img src="/logo.svg" alt="logo" />

        <button className="md:hidden" onClick={() => setMenuOpen(true)}>
          <HiOutlineMenuAlt3 className="text-4xl cursor-pointer" />
        </button>
      </section>

      <div
        className={`fixed top-0 right-0 w-screen h-screen bg-bg-1 z-50 transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center px-5 py-5 border-b border-gray-400">
          <img src="/logo.svg" />

          <IoClose
            className="text-4xl cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <ul className="flex flex-col gap-4 font-medium text-[16px] text-tx-1 p-6">
          <Link to="/">
          <li>
            <a>Home</a>
          </li>
          </Link>
          
<Link to="/cars">
  <li>
            <a >Cars</a>
          </li>
</Link>
        

          <li>
            <a href="#">My Bookings</a>
          </li>

          <li>
            <a href="#">List Cars</a>
          </li>
        </ul>

        <div className="px-6 ">
          <button className="w-[110px] bg-blue-600 text-white py-2 rounded-xl text-[16px] font-medium">
            Login
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
