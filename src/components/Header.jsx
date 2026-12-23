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
      <div className="hidden lg:flex items-center gap-3.5 absolute right-10">
        <UserData />
        <Link
          to="/cart"
          aria-label="Shopping cart"
          className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#0F172E] to-[#080E1F] text-[#e6ebee] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6c63ff]/60 hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(92,78,223,0.45)]"
        >
          <BiCart className="text-xl transition-transform duration-300 group-hover:scale-105" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full home-shop-now-btn-bg px-1 text-[11px] font-semibold text-white ring-2 ring-[#060d1c] shadow-md">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Header;
