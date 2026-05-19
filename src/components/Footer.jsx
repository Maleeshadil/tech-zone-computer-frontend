import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaLocationArrow } from "react-icons/fa6";
import { GrLocationPin } from "react-icons/gr";
import { FiClock } from "react-icons/fi";

const Footer = () => {
  return (
    <div className="w-full  bg-[#080e1f]  relative px-10 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        {/* About Us */}
        <div className=" z-10">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/footer_logo_1.png"
              alt="footer_logo"
              className="w-[50px] h-[50px]"
            />
            <div className="flex flex-col leading-tight">
              <h3 className="text-[#eaebee] font-semibold tracking-wider flex">
                THCH ZO<h3 className="text-[#c0b9f6]">NE</h3>
              </h3>
              <span className="text-[#6a6c7a] tracking-wider text-[8px]">
                COMPUTER SOLUTIONS
              </span>
            </div>
          </div>
          <p className="text-[#e6ebee]/60 text-sm leading-relaxed">
            Your one-stop destination for all your technology needs. We provide
            high-quality products and expert advice, and trusted service.
          </p>
          <p className="mt-4 text-sm text-[#ffffff]">Follow Us</p>
          <div className="flex gap-4 mt-3">
            <a
              href="https://www.facebook.com/techzone"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 bg-[#0e1629] p-2 rounded-full text-[#ffffff] hover:text-[#1ec6d9] transition-colors duration-300"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/techzone"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 bg-[#0e1629] p-2 rounded-full text-[#ffffff] hover:text-[#1ec6d9] transition-colors duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 bg-[#0e1629]  p-2 rounded-full text-[#ffffff] hover:text-[#1ec6d9] transition-colors duration-300"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/*Links */}
        <div className="z-10 ">
          <h3 className="font-semibold mb-4 text-[#ffffff]">Quick Links</h3>
          <ul className="space-y-3 text-[#cbd5db] text-sm">
            <li className="hover:text-[#1ec6d9] transition-colors duration-300 py-1">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-[#1ec6d9] transition-colors duration-300 py-1">
              <Link to="/about">About Us</Link>
            </li>
            <li className="hover:text-[#1ec6d9] transition-colors duration-300 py-1">
              <Link to="/products">Products</Link>
            </li>
            <li className="hover:text-[#1ec6d9] transition-colors duration-300 py-1">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="z-10 ">
          <h3 className="font-semibold mb-4 text-[#ffffff]">Contact Info</h3>
          <ul className="space-y-3 text-[#e6ebee] text-sm">
            <li className="flex items-center gap-2 py-1">
              <GrLocationPin className="text-[#a395cd]" /> 123 Tech Street, Digital City
            </li>
            <li className="flex items-center gap-2 py-1">
              <FiPhone className="text-[#a395cd]" /> +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-2 py-1">
              <FiMail className="text-[#a395cd]" /> info@techzone.com
            </li>
            <li className="flex items-center gap-2 text-white/50 py-1">
              <FiClock className="text-[#a395cd]" /> Mon-Sat : 9:00 AM - 6:00 PM
            </li>
          </ul>
        </div>

        {/* Newsletter & Social Media */}
        <div className="z-10 ">
          <h3 className="font-semibold mb-4 text-[#ffffff]">Stay Connected</h3>
          <p className="text-[#e6ebee] text-sm mb-4">
            Subscribe to our newsletter for the latest updates and offers.
          </p>
          <div className="flex item-center bg-white/10 rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-4 py-2 outline-none text-sm w-full"
            />
            <button className="main-footer-bt-sub-bg px-4 py-2">
              <FaLocationArrow className="text-[#dadbf7]" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-18 p-10 border-t border-[#343a4b] flex flex-col md:flex-row justify-between text-[#49536f]">
        <p className="text-center">
          &copy; {new Date().getFullYear()} Tech Zone Computer Solutions. All
          rights reserved |{" "}
          <span className="whitespace-nowrap ">
            Designed by{" "}
            <span className="text-[#1867ac] text-sm">Maleesha Dilshan</span>
          </span>
        </p>
        <div className="flex items-center justify-center lg:flex  gap-4 mt-2">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>

      {/* FLOAT BUTTONS */}
      <div className="fixed bottom-6 left-6 bg-green-500 text-white p-4 rounded-full shadow-lg z-13">
        <FaWhatsapp size={20} />
      </div>

      <div className="fixed bottom-6 right-6 bg-[#43219f] text-white p-3 rounded-full z-13">
        ↑
      </div>
    </div>
  );
};

export default Footer;
