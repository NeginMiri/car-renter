
import { LuFacebook } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";
import { LuLinkedin } from "react-icons/lu";
const Footer = () => {
  return (
    <>
      <section className="bg-white flex flex-col gap-8 px-5 pt-20">
        <div className="flex flex-col gap-2">
          <img src="./public/logo.svg" className="w-[160px] h-[35px]" />
          <p className="text-gray-500 text-[14px] font-medium">
            Premium car rental service with a wide selection of luxury and
            everyday vehicles for all your driving needs.
          </p>
        </div>
        <div className="flex gap-3 text-gray-500">
          <div className="text-[20px]">
            <LuFacebook />
          </div>
          <div className="text-[20px]">
            <FaInstagram />
          </div>
          <div className="text-[20px]">
            <FiTwitter />
          </div>
          <div className="text-[20px]">
            <LuLinkedin />
          </div>
        </div>
        <div className="flex flex-col gap-2 text-gray-500 text-[14px]">
          <h2 className="text-gray-900 font-medium text-[16px]">Quick Links</h2>
          <p>Home</p>
          <p>Browse Cars</p>
          <p>List Your Car</p>
          <p>About Us</p>
        </div>

        <div className="flex flex-col gap-2 text-gray-500 text-[14px]">
          <h2 className="text-gray-900 font-medium text-[16px]">Resources</h2>
          <p>Help Center</p>
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
          <p>Insurance</p>
        </div>

        <div className="flex flex-col gap-2 text-gray-500 text-[14px]">
          <h2 className="text-gray-900 font-medium text-[16px]">Contact</h2>
          <p>1234 Luxury Drive</p>
          <p>San Francisco, CA 94107</p>
          <p>+1 234 567890</p>
          <p>info@example.com</p>
        </div>
      </section>
      <div className="px-5 py-10 bg-white">
        <div className="flex gap-4 flex-col px-5 border-t border-t-gray-400 text-gray-500 py-5 text-[14px] justify-center items-center">
          <p>© 2026 Brand. All rights reserved.</p>
          <div className="flex">
            <p className="border-r border-r-gray-500 text-gray-500 pr-4">
              Privacy
            </p>
            <p className="border-r border-r-gray-500 text-gray-500 pr-4 pl-4">
              Terms
            </p>
            <p className=" text-gray-500 pl-4">
              Cookies
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer