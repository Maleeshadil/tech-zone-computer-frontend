import { Link } from "react-router-dom";
import { BiCart } from "react-icons/bi";
import { GiHamburgerMenu } from "react-icons/gi";
import { LuPanelRightClose } from "react-icons/lu";
import { useState, useEffect } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="w-full top-0 h-[70px] bg-gradient-to-r from-[#0b1f2a] to-[#0a2430] relative flex items-center justify-center shrink-0">
      {/* Mobile Menu Icon */}
      <GiHamburgerMenu
        onClick={() => {
          setIsOpen(true);
        }}
        size={28}
        color="white"
        className="absolute right-5 lg:hidden cursor-pointer hover:scale-110 transition-transform duration-200"
      />

      <Link
        to="/"
        className="flex items-center justify-center absolute left-10"
      >
        <img
          src="/logo.png"
          alt="logo"
          className="h-[42px] w-[42px] object-contain mr-2 rounded-full shadow-md border border-[#1ec6d9]/30 "
        />
        <p className="text-md font-bold text-[#1ec6d9]">
          Tech Zone Computer Solutions
        </p>
      </Link>
      <div className="h-full lg:flex items-center justify-center hidden gap-10">
        <Link to="/" className="text-md font-semibold text-[#e6ebee]">
          Home
        </Link>
        <Link to="/products" className="text-md font-semibold text-[#e6ebee]">
          Products
        </Link>
        <Link to="/contact" className="text-md font-semibold text-[#e6ebee]">
          Contact Us
        </Link>
      </div>
      <Link
        to="/cart"
        className="w-[50px] h-[50px] absolute right-10 lg:flex justify-center items-center hidden"
      >
        <BiCart className="text-[#e6ebee] text-3xl" />
      </Link>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="fixed backdrop-blur-sm w-full h-screen top-0 left-0 transition-opacity duration-300 z-99">
          <div className="absolute right-0 top-0 w-[300px] h-full bg-gradient-to-b from-[#0b1f2a] to-[#0a2430] shadow-2xl rounded-l-2xl flex flex-col">
            {/* Sidebar Header */}
            <div className="h-[60px] bg-[#061a27] flex items-center px-4 relative shadow-md border-b border-[#1ec6d9]/30">
            
              <h1 className="text-[#1ec6d9] text-sm font-semibold ml-2">
                Tech Zone Computer Solutions
              </h1>

              <LuPanelRightClose
                onClick={() => {
                  setIsOpen(false);
                }}
                size={26}
                color="#1ec6d9"
                className="absolute right-4 cursor-pointer hover:rotate-90 transition-transform duration-300"
              />
            </div>

            {/* Sidebar Links */}
            <div className="flex flex-col mt-6 px-6 gap-5 text-[#e6ebee] font-medium">
              <Link
                to="/"
                className="hover:text-[#1ec6d9] hover:border-b-2 hover:border-[#1ec6d9] transition-colors cursor-pointer"
              >
                Home
              </Link>
              <Link
                to="/products"
                className="hover:text-[#1ec6d9] hover:border-b-2 hover:border-[#1ec6d9] transition-colors cursor-pointer"
              >
                Products
              </Link>
              <Link
                to="/about"
                className="hover:text-[#1ec6d9] hover:border-b-2 hover:border-[#1ec6d9] transition-colors cursor-pointer"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="hover:text-[#1ec6d9] hover:border-b-2 hover:border-[#1ec6d9] transition-colors cursor-pointer"
              >
                Contact
              </Link>
              <Link
                to="/login"
                className="hover:text-[#1ec6d9] hover:border-b-2 hover:border-[#1ec6d9] transition-colors cursor-pointer"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:text-[#1ec6d9] hover:border-b-2 hover:border-[#1ec6d9] transition-colors cursor-pointer"
              >
                Register
              </Link>
            </div>

            {/* Bottom Section */}
            <div className="mt-auto p-6 border-t border-[#1ec6d9]/30 flex items-center justify-between">
              <Link
                to="/cart"
                className="flex items-center gap-2 text-[#1ec6d9] font-medium hover:text-[#e6ebee] cursor-pointer"
              >
                <BiCart size={22} />
                Cart
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
