import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { RxDashboard } from "react-icons/rx";
import {
  FiShoppingCart,
  FiUsers,
  FiSettings,
  FiMenu,
  FiX,
  FiTag,
  FiLogOut,
  FiExternalLink,
  FiChevronDown,
} from "react-icons/fi";
import { MdOutlineRateReview } from "react-icons/md";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { AiOutlineProduct } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { useAuthContext } from "../context/useAuthContext.js";
import { useState } from "react";

const PROMOTION_SUBMENUS = [
  { label: "Coupon Codes", to: "/admin/promotions/coupons" },
  { label: "Automatic Discounts", to: "/admin/promotions/discounts" },
  { label: "Promotional Offers", to: "/admin/promotions/offers" },
  { label: "Campaign Management", to: "/admin/promotions/campaigns" },
  { label: "Promotion Analytics", to: "/admin/promotions/analytics" },
];

const AdminSidebar = () => {
  const { user, logout } = useAuthContext();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [promotionsOpen, setPromotionsOpen] = useState(() =>
    location.pathname.startsWith("/admin/promotions"),
  );
  const navigate = useNavigate();

  const handleLogout = async () => {
    setIsOpen(false);
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Logout failed. Please try again.",
      );
    }
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-[#19163e] p-2 rounded-lg text-white shadow-lg"
      >
        {isOpen ? (
          <FiX className="text-2xl" />
        ) : (
          <FiMenu className="text-2xl" />
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed z-40 transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="w-[250px] h-screen bg-[#040F22] shadow-2xl flex flex-col">
          <div className="flex flex-col items-center px-4 py-4 gap-2">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="logo"
                className="w-[42px] h-[42px] rounded-full"
              />
              <div className="flex flex-col leading-tight">
                <h3 className="text-lg font-semibold flex gap-1.5">
                  <span className="text-[#f7f6f8]">TECH</span>
                  <span className="text-[#3f3ed5]">ZONE</span>
                </h3>
                <span className="text-[#8b8d98] text-[9px] tracking-widest uppercase">
                  COMPUTER SOLUTION
                </span>
              </div>
            </div>
          </div>
          <div className="border-t  border-white/10 my-2"></div>
          <div className="flex-1 px-4 py-4 flex flex-col overflow-y-auto dark-scrollbar">
            <nav className="space-y-1.5">
              <NavLink
                to="/admin"
                end
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <RxDashboard className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/admin/users"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <FiUsers className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Customers</span>
              </NavLink>

              <NavLink
                to="/admin/products"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <AiOutlineProduct className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Products</span>
              </NavLink>

              <NavLink
                to="/admin/orders"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <FiShoppingCart className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Orders</span>
              </NavLink>

              <NavLink
                to="/admin/reviews"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <MdOutlineRateReview className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Reviews</span>
              </NavLink>

              <div>
                <button
                  type="button"
                  onClick={() => setPromotionsOpen((prev) => !prev)}
                  aria-expanded={promotionsOpen}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors cursor-pointer ${
                    location.pathname.startsWith("/admin/promotions")
                      ? "text-[#c2c4d2] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e]"
                      : "text-[#737D96] hover:text-[#3f3ed5]"
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                      <FiTag className="text-xl text-[#9CA2E9]" />
                    </div>
                    <span>Promotions</span>
                  </div>
                  <FiChevronDown
                    className={`text-sm transition-transform duration-200 ${
                      promotionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {promotionsOpen && (
                  <div className="mt-1 ml-5 pl-3 border-l border-white/10 space-y-1">
                    {PROMOTION_SUBMENUS.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                            isActive
                              ? "bg-[#19163e] text-white border-r-2 border-[#5c34cc]"
                              : "text-[#737D96] hover:text-[#9CA2E9] hover:bg-white/[0.03]"
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/admin/reports"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <HiOutlineDocumentReport className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Reports</span>
              </NavLink>

              <NavLink
                to="/admin/settings"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex gap-3 items-center text-[#737D96] border-r-2 border-[#5c34cc] bg-gradient-to-r from-[#111e47] to-[#19163e] p-3 rounded-lg"
                    : "flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3"
                }
              >
                <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                  <FiSettings className="text-xl text-[#9CA2E9]" />
                </div>
                <span>Settings</span>
              </NavLink>

              <div className="border-t border-white/10 my-2 pt-2 space-y-1">
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="flex gap-3 items-center text-[#737D96] hover:text-[#3f3ed5] p-3 rounded-lg transition-colors"
                >
                  <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                    <FiExternalLink className="text-xl text-[#9CA2E9]" />
                  </div>
                  <span>Go to Site</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex gap-3 items-center text-[#737D96] hover:text-rose-400 hover:bg-rose-500/10 p-3 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="bg-[#0F133E] w-8 h-8 rounded-full flex items-center justify-center">
                    <FiLogOut className="text-xl text-[#9CA2E9]" />
                  </div>
                  <span>Logout</span>
                </button>
              </div>
            </nav>
            {/* Bottom Section */}

            <div className=" mt-auto pt-4 border-t border-white/10 ">
              <div className="flex items-center gap-3 bg-[#0e1624] p-3 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-400 flex items-center justify-center text-white font-semibold">
                  <CgProfile className="w-full h-full" />
                </div>
                <div>
                  <p className="text-sm text-white">{user?.name || "Admin"}</p>
                  <p className="text-xs text-gray-400">
                    {user?.email || "admin@example.com"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;
