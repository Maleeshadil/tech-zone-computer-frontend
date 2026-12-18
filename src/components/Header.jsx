import { Link, NavLink } from "react-router-dom";
import { BiCart } from "react-icons/bi";
import { GiHamburgerMenu } from "react-icons/gi";
import { LuPanelRightClose } from "react-icons/lu";
import UserData from "./UserData";
import { useCart } from "../context/useCart.js";

const Header = () => {
  const { cartCount } = useCart();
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
            TECH ZO<span className="text-[#c0b9f6]">NE</span>
          </h3>
          <span className="text-[#6a6c7a] tracking-wider text-[8px]">
            COMPUTER SOLUTIONS
          </span>
        </div>
      </Link>
      <div className="h-full lg:flex items-center justify-center hidden gap-10">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `text-sm font-inter tracking-[3px] font-semibold text-[#cbcac8]  ${isActive ? "border-b-1 pb-1 border-[#663dba] active-text-color " : " hover:text-[#6636e5] transition duration-300"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            `text-sm font-inter tracking-[3px] font-semibold text-[#cbcac8] ${isActive ? "border-b-1 pb-1 border-[#663dba] active-text-color " : " hover:text-[#6636e5]"}`
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/contact-us"
          className={({ isActive }) =>
            `text-sm font-inter tracking-[3px] font-semibold text-[#cbcac8] ${isActive ? "border-b-1 pb-1 border-[#663dba] active-text-color " : " hover:text-[#6636e5]"}`
          }
        >
          Contact Us
        </NavLink>
      </div>
      <div className="absolute right-30 lg:flex hidden text-sm font-inter tracking-[3px] font-semibold text-[#cbcac8]">
        <UserData />
      </div>
      <div className="absolute right-10 lg:flex hidden">
        <Link
          to="/cart"
          className="relative w-[50px] h-[50px] flex justify-center items-center  bg-[#030c1a] border-2 border-white/10 rounded-l-2xl rounded-r-2xl"
        >
          <BiCart className="text-[#e6ebee] text-2xl" />
          {cartCount > 0 && (
            <p className="absolute -top-2 -right-2 bg-[#5419e8] text-white text-[11px] w-5 h-5 rounded-full flex items-center justify-center font-medium shadow-md">
              {cartCount}
            </p>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Header;
