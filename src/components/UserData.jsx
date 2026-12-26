import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import {
  IoChevronDown,
  IoSettingsOutline,
  IoReceiptOutline,
  IoLogOutOutline,
} from "react-icons/io5";
import { useAuthContext } from "../context/useAuthContext.js";

const UserData = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { logout, user } = useAuthContext();

  const displayName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    user?.name ||
    "Tech Zone User";

  const hasCustomAvatar = Boolean(
    user?.image && !user.image.includes("default-profile") && !imgError,
  );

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
        <div className="relative" ref={dropdownRef}>
          {/* Unified Profile Trigger */}
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            aria-label="Account menu"
            className="group flex items-center gap-2.5 rounded-xl border border-white/15 bg-gradient-to-br from-[#0F172E] to-[#080E1F] px-2.5 py-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6c63ff]/60 hover:shadow-[0_8px_20px_-6px_rgba(92,78,223,0.45)] cursor-pointer"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-[#5b47fb] to-[#2563eb] shadow-[0_0_12px_rgba(91,71,251,0.45)]">
              {hasCustomAvatar ? (
                <img
                  src={user.image}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                  alt={displayName}
                />
              ) : (
                <FiUser size={16} className="text-white" />
              )}
            </div>

            <div className="hidden lg:block text-left leading-tight pr-0.5">
              <p className="font-inter text-xs font-semibold tracking-wide text-white max-w-[120px] truncate">
                {displayName}
              </p>
              <p className="font-inter text-[10px] text-slate-400">
                Welcome back
              </p>
            </div>

            <IoChevronDown
              className={`text-slate-400 text-xs transition-transform duration-300 group-hover:text-white ${
                isDropdownOpen ? "rotate-180 text-white" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-60 rounded-2xl border border-white/10 bg-[#0b1224] shadow-2xl shadow-black/60 overflow-hidden z-50 max-sm:bottom-full max-sm:top-auto max-sm:mb-2 max-sm:mt-0">
              {/* User Info Header */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-gradient-to-r from-[#5b47fb]/15 via-[#111936] to-transparent">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-[#5b47fb] to-[#2563eb]">
                  {hasCustomAvatar ? (
                    <img
                      src={user.image}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                      alt={displayName}
                    />
                  ) : (
                    <FiUser size={17} className="text-white" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-inter text-sm font-semibold truncate">
                    {displayName}
                  </p>
                  <p className="text-slate-400 font-inter text-xs truncate">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2 space-y-1">
                <button
                  type="button"
                  onClick={() => handleDropdownAction("settings")}
                  className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-slate-200 hover:bg-[#5b47fb]/15 hover:text-white transition-all duration-200 font-inter text-sm cursor-pointer"
                >
                  <IoSettingsOutline className="text-lg text-indigo-400" />
                  Settings
                </button>

                <button
                  type="button"
                  onClick={() => handleDropdownAction("orders")}
                  className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-slate-200 hover:bg-[#5b47fb]/15 hover:text-white transition-all duration-200 font-inter text-sm cursor-pointer"
                >
                  <IoReceiptOutline className="text-lg text-indigo-400" />
                  My Orders
                </button>

                <div className="border-t border-white/10 mt-1 pt-1">
                  <button
                    type="button"
                    onClick={() => handleDropdownAction("logout")}
                    className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-rose-400 hover:bg-rose-500/15 transition-all duration-200 font-inter text-sm cursor-pointer"
                  >
                    <IoLogOutOutline className="text-lg" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          <Link
            to="/login"
            className="group flex items-center gap-2 rounded-xl border border-white/15 bg-gradient-to-br from-[#0F172E] to-[#080E1F] px-3.5 py-2 font-inter text-sm font-medium tracking-wide text-[#e6ebee] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6c63ff]/60 hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(92,78,223,0.35)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#5b47fb] to-[#2563eb] text-white shadow-[0_0_10px_rgba(91,71,251,0.4)]">
              <FiUser size={13} />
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
