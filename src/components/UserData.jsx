import { useEffect, useState, useRef } from "react";
import api from "../utils/api";
import { getAccessToken } from "../utils/tokenStore";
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
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { logout } = useAuthContext();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = getAccessToken();
        if (!token) return;

        const response = await api.get("/auth/me");

        console.log("user data:", response.data);

        setUser(response.data.data);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        toast.error(
          error.response?.data?.message || "Failed to fetch user data:",
        );
      }
    };

    fetchUser();
  }, []);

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
                  alt={user.firstName}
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
                    {user.firstName} {user.lastName}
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
              {user.firstName}
            </p>
            <p className="text-[#6a6c7a] font-inter text-xs tracking-wider">
              Welcome back
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="w-[45px] h-[45px] flex justify-center items-center bg-[#030c1a] border-2 border-white/10 rounded-full text-[#cbcac8] text-xl hover:border-[#5419e8]/50 hover:text-[#6636e5] transition-all duration-300"
          >
            <CiUser />
          </Link>
          <Link
            to="/register"
            className="hidden lg:block text-[#cbcac8] font-inter text-sm font-medium tracking-[1px] hover:text-[#6636e5] transition-colors duration-300"
          >
            Register
          </Link>
        </div>
      )}
    </>
  );
};

export default UserData;
