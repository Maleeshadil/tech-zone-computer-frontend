import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { CiUser } from "react-icons/ci";
import {
  IoChevronDown,
  IoSettingsOutline,
  IoReceiptOutline,
  IoLogOutOutline,
} from "react-icons/io5";
import { useAuthContext } from "../context/useAuthContext.js";

const UserData = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { logout,user } = useAuthContext();

  const handleDropdownAction = async (action) => {
    setIsDropdownOpen(false);

    switch (action) {
      case "settings":
        navigate("/settings");
        break;
      case "orders":
        navigate("/my-orders");
        break;
      case "logout":
        try {
          await logout();
          navigate("/login");
        } catch (error) {
         
          toast.error(
            error.response?.data?.message ||
              "Logout failed. Please try again.",
          );
        }
        break;
      default:
        break;
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <>
      {user ? (
        <div className="flex items-center gap-3">
          <div className="relative" ref={dropdownRef}>
            {/* User Avatar & Dropdown Trigger */}
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-full hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-[30px] h-[30px] rounded-full border-2 border-white/10 overflow-hidden bg-[#030c1a] group-hover:border-[#5419e8]/50 transition-all duration-300">
                <img
                  src={user.image}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  alt={user.name}
                />
              </div>
              <IoChevronDown
                className={`text-[#cbcac8] text-sm transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-[#030c1a] border border-white/10 rounded-lg shadow-2xl shadow-black/50 overflow-hidden z-50 max-sm:bottom-full max-sm:top-auto max-sm:mb-2 max-sm:mt-0">
                {/* User Info Header */}
                <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-[#5419e8]/10 to-transparent">
                  <p className="text-[#cbcac8] font-inter text-sm font-medium tracking-[1px]">
                    {user.name} 
                  </p>
                  <p className="text-[#6a6c7a] font-inter text-xs tracking-wider">
                    {user.email}
                  </p>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button
                    onClick={() => handleDropdownAction("settings")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-[#cbcac8] hover:bg-white/5 hover:text-[#6636e5] transition-all duration-200 font-inter text-sm tracking-[1px]"
                  >
                    <IoSettingsOutline className="text-lg" />
                    Settings
                  </button>

                  <button
                    onClick={() => handleDropdownAction("orders")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-[#cbcac8] hover:bg-white/5 hover:text-[#6636e5] transition-all duration-200 font-inter text-sm tracking-[1px]"
                  >
                    <IoReceiptOutline className="text-lg" />
                    My Orders
                  </button>

                  <div className="border-t border-white/10 mt-2 pt-2">
                    <button
                      onClick={() => handleDropdownAction("logout")}
                      className="w-full flex items-center gap-3 px-4 py-3 text-[#cbcac8] hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 font-inter text-sm tracking-[1px]"
                    >
                      <IoLogOutOutline className="text-lg" />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="hidden lg:block">
            <p className="text-[#cbcac8] font-inter text-sm font-medium tracking-[1px]">
              {user.name}
            </p>
            <p className="text-[#6a6c7a] font-inter text-xs tracking-wider">
              Welcome back
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          <Link
            to="/login"
            className="group flex items-center gap-2 rounded-xl border border-white/15 bg-gradient-to-br from-[#0F172E] to-[#080E1F] px-3.5 py-2 font-inter text-sm font-medium tracking-wide text-[#e6ebee] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6c63ff]/60 hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(92,78,223,0.35)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#3a2386]/60 text-[#c0b9f6] transition-colors duration-300 group-hover:bg-[#5b47fb]/40 group-hover:text-white">
              <CiUser size={15} />
            </span>
            <span>Login</span>
          </Link>
          <Link
            to="/register"
            className="hidden lg:inline-flex items-center justify-center rounded-xl home-shop-now-btn-bg px-4 py-2.5 font-inter text-sm font-medium tracking-wide text-white shadow-[0_6px_18px_-6px_rgba(74,38,174,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95"
          >
            Register
          </Link>
        </div>
      )}
    </>
  );
};

export default UserData;
