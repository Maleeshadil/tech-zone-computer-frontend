import { GoHome } from "react-icons/go";
import { CiShoppingCart } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { PiShoppingBagLight } from "react-icons/pi";
import { NavLink } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import { useCart } from "../context/useCart.js";
import UserData from "./UserData.jsx";

const BottomNav = () => {
    const { user } = useAuthContext();
    const { cartCount } = useCart();
  return (
    <div className="flex lg:hidden w-full fixed bottom-0 h-[80px] p-2  justify-evenly items-center bg-[#0E1729] z-11 rounded-tr-2xl rounded-tl-2xl shadow-2xl">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-1 ${isActive ? "text-[#6636e5]" : "text-[#cbcac8] hover:text-[#6636e5]"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`text-2xl p-3 ${isActive ? "bg-[#6636e5]/10 rounded-full" : ""}`}
            >
              <GoHome />
            </div>
            <span className="text-sm tracking-wider font-inter ">Home</span>
          </>
        )}
      </NavLink>
      <NavLink
        to="/products"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-1 ${isActive ? "text-[#6636e5]" : "text-[#cbcac8] hover:text-[#6636e5]"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`text-2xl p-3 ${isActive ? "bg-[#6636e5]/10 rounded-full" : ""}`}
            >
              <PiShoppingBagLight />
            </div>
            <span className="text-sm tracking-wider font-inter">Shop</span>
          </>
        )}
      </NavLink>
      <NavLink
        to="/search"
        className="flex flex-col items-center justify-center gap-1 text-[#6636e5]"
      >
        <div className="text-2xl p-3 bg-[#111d39] rounded-full shadow-lg ">
          <CiSearch />
        </div>
        <span className="text-sm tracking-wider font-inter">Search</span>
      </NavLink>
      <NavLink
        to="/cart"
        className={({ isActive }) =>
          `relative flex flex-col items-center justify-center gap-1 ${isActive ? "text-[#6636e5]" : "text-[#cbcac8] hover:text-[#6636e5]"}`
        }
      >
        {({ isActive }) => (
          <>
            <div
              className={`text-2xl p-3 ${isActive ? "bg-[#6636e5]/10 rounded-full" : ""}`}
            >
              <CiShoppingCart />
            </div>
            <span className="text-sm tracking-wider font-inter">Cart</span>
            {cartCount > 0 && (
              <span className="absolute top-2 right-1 bg-[#6636e5] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </>
        )}
      </NavLink>
      {user ? (
        <UserData className="hover:text-[#6636e5]" />
      ) : (
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 ${isActive ? "text-[#6636e5]" : "text-[#cbcac8] hover:text-[#6636e5]"}`
          }
        >
          {({ isActive }) => (
            <>
              <div
                className={`text-2xl p-3 ${isActive ? "bg-[#6636e5]/10 rounded-full" : ""}`}
              >
                <CiUser />
              </div>
              <span className="text-sm tracking-wider font-inter">Login</span>
            </>
          )}
        </NavLink>
      )}
    </div>
  );
};

export default BottomNav;
