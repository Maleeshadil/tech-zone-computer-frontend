import React from "react";
import { IoIosLogOut } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";

const LogoutTab = () => {
  const navigate = useNavigate();
  const { logout } = useAuthContext();

  const handleLogout = async () => {
    await logout();
     navigate("/login", { replace: true });
  };

  const handleCancel = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#5b47fb]/50 flex items-center justify-center">
          <IoIosLogOut size={22} />
        </div>
        <h2 className="text-base md:text-xl font-semibold">Logout</h2>
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center py-12 space-y-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
          <IoIosLogOut size={48} />
        </div>

        <div className="text-center space-y-3">
          <h3 className="text-2xl font-semibold">
            Are you sure you want to logout?
          </h3>
          <p className="text-gray-400 text-base">
            You will be redirected to the login page
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <button
            onClick={handleCancel}
            className="flex-1 px-8 py-3 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            className="flex-1 px-8 py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
          >
            <IoIosLogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutTab;
