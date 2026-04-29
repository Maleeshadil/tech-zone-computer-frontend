import { NavLink } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { FiShoppingCart, FiUsers, FiSettings } from "react-icons/fi";
import { MdOutlineRateReview } from "react-icons/md";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { AiOutlineProduct } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { useAuthContext } from "../context/useAuthContext.js";

const AdminSidebar = () => {
  const { user } = useAuthContext();
  return (
    <div className="fixed ">
      <div className="w-[250px] h-screen admin-sidebar-bg  shadow-2xl flex flex-col  ">
        <div className="flex flex-col items-center px-4 py-4 gap-2">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="logo"
              className="w-[42px] h-[42px] rounded-full"
            />
            <h3 className="text-lg font-semibold flex gap-2">
              <span className="text-[#f7f6f8]">TECH</span>
              <span className="text-[#3f3ed5]">ZONE</span>
            </h3>
          </div>
          <div className="flex items-center gap-2 w-full justify-center">
            <span className="w-8 sm:w-12 h-[1px] bg-[#8b8d98]"></span>
            <span className="text-[#8b8d98] text-[9px] sm:text-[10px] tracking-wider whitespace-nowrap">
              ADMIN PANEL
            </span>
            <span className="w-8 sm:w-12 h-[1px] bg-[#8b8d98]"></span>
          </div>
        </div>
        <div className="border-t  border-white/10 my-2"></div>
        <div className="flex-1 px-4 py-4 flex flex-col">
          <nav className="space-y-2">
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <RxDashboard className="text-xl" />
              <span>Dashboard</span>
            </NavLink>

            <NavLink
              to="/admin/users"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <FiUsers className="text-xl" />
              <span>Users</span>
            </NavLink>

            <NavLink
              to="/admin/products"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <AiOutlineProduct className="text-xl" />
              <span>Products</span>
            </NavLink>

            <NavLink
              to="/admin/orders"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <FiShoppingCart className="text-xl" />
              <span>Orders</span>
            </NavLink>

            <NavLink
              to="/admin/reviews"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <MdOutlineRateReview className="text-xl" />
              <span>Reviews</span>
            </NavLink>

            <NavLink
              to="/admin/reports"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <HiOutlineDocumentReport className="text-xl" />
              <span>Reports</span>
            </NavLink>

            <NavLink
              to="/admin/settings"
              className={({ isActive }) =>
                isActive
                  ? "flex gap-3 items-center text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                  : "flex gap-3 items-center text-[#fcfcfd] hover:text-[#3f3ed5] p-3"
              }
            >
              <FiSettings className="text-xl" />
              <span>Settings</span>
            </NavLink>
          </nav>
          {/* Bottom Section */}

          <div className=" mt-auto pt-4 border-t border-white/10 ">
            <div className="flex items-center gap-3 bg-gray-800/40 p-3 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-400 flex items-center justify-center text-white font-semibold">
                <CgProfile className="w-full h-full" />
              </div>
              <div >
                <p className="text-sm text-white">{user?.name || 'Admin'}</p>
                <p className="text-xs text-gray-400">{user?.email || 'admin@example.com'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
