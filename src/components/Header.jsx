import { Link } from "react-router-dom";
import { BiCart } from "react-icons/bi";
import { GiHamburgerMenu } from "react-icons/gi";
import { LuPanelRightClose } from "react-icons/lu";


const Header = () => {
  return (
    <div className="w-full top-0 h-[70px] main-header-bg relative lg:flex items-center justify-center shrink-0 border-b-2 border-white/10">
      {/* Mobile Menu Icon */}
      {/* <GiHamburgerMenu
        onClick={() => {
          setIsOpen(true);
        }}
        size={28}
        color="white"
        className="absolute right-5 lg:hidden cursor-pointer hover:scale-110 transition-transform duration-200"
      /> */}

      <Link
        to="/"
        className="flex items-center justify-center lg:absolute lg:left-10 pt-2 lg:pt-0"
      >
        <img
          src="/footer_logo_1.png"
          alt="logo"
          className="h-[50px] w-[50px] object-contain shadow-md "
        />
        <div className="flex flex-col  leading-tight">
          <h3 className="text-[#eaebee] font-semibold tracking-wider flex">
            THCH ZO<span className="text-[#c0b9f6]">NE</span>
          </h3>
          <span className="text-[#6a6c7a] tracking-wider text-[8px]">
            COMPUTER SOLUTIONS
          </span>
        </div>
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
        className="w-[50px] h-[50px] absolute right-10 lg:flex justify-center items-center hidden bg-[#030c1a] border-2 border-white/10 rounded-l-2xl rounded-r-2xl"
      >
        <BiCart className="text-[#e6ebee] text-2xl" />
      </Link>
     
    </div>
  );
};

export default Header;
