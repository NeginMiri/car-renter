import { useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
const [showAuth, setShowAuth] = useState(false);
const [isLogin, setIsLogin] = useState(true);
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
              <a>Cars</a>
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
          <button
            onClick={() => setShowAuth(true)}
            className="w-[110px] bg-blue-600 text-white py-2 rounded-xl text-[16px] font-medium"
          >
            Login
          </button>
        </div>
      </div>
      {showAuth && (
        <div
          onClick={() => setShowAuth(false)}
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-[330px] rounded-2xl p-8"
          >
            <h2 className="text-[24px] text-center font-bold text-blue-500 mb-8">
              {isLogin ? "User Login" : "User Sign Up"}
            </h2>

            {!isLogin && (
              <div className="mb-4">
                <label className="text-gray-500">Name</label>

                <input
                  type="text"
                  placeholder="type here"
                  className="border border-gray-400 w-full p-2 rounded-lg mt-1 focus:border-2 focus:border-blue-600  outline-none transition-all"
                />
              </div>
            )}

            <div className="mb-4">
              <label className="text-gray-500">Email</label>

              <input
                type="email"
                placeholder="type here"
                className="border border-gray-400 w-full p-2 rounded-lg mt-1 focus:border-2 focus:border-blue-600  outline-none transition-all"
              />
            </div>

            <div className="mb-6">
              <label className="text-gray-500">Password</label>

              <input
                type="password"
                placeholder="type here"
                className="border border-gray-400 w-full p-2 rounded-lg mt-1 focus:border-2 focus:border-blue-600  outline-none transition-all"
              />
            </div>
            <p className="mb-6 flex gap-1">
              {isLogin ? (
                <>
                <p className="text-[14px] text-gray-700">Create an account?</p>
                  
                  <span
                    onClick={() => setIsLogin(false)}
                    className="text-blue-600 text-[14px] cursor-pointer font-medium"
                  >
                    {" "}
                    click here
                  </span>
                </>
              ) : (
                <>
                  Already have account?
                  <span
                    onClick={() => setIsLogin(true)}
                    className="text-blue-600 cursor-pointer"
                  >
                    {" "}
                    click here
                  </span>
                </>
              )}
            </p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
              {isLogin ? "Login" : "Create Account"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
