import { GoHome } from "react-icons/go";
import { CiShoppingCart, CiSearch, CiUser } from "react-icons/ci";
import { PiShoppingBagLight } from "react-icons/pi";
import { Link, NavLink } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import { useCart } from "../context/useCart.js";
import UserData from "./UserData.jsx";

const BottomNav = () => {
  const { user } = useAuthContext();
  const { cartCount } = useCart();

  const navItemClass = ({ isActive }) =>
    `relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all duration-200 ${
      isActive
        ? "text-[#b6aeff]"
        : "text-slate-400 hover:text-slate-200 active:scale-95"
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080F20]/90 backdrop-blur-xl shadow-[0_-12px_32px_rgba(0,0,0,0.55)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid h-[68px] max-w-lg grid-cols-5 items-center px-2">
        {/* Home */}
        <NavLink to="/" end className={navItemClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#7047db] to-[#4354e2]"
                />
              )}
              <div
                className={`flex h-8 w-10 items-center justify-center rounded-xl text-xl transition-all ${
                  isActive ? "bg-[#5b47fb]/20 text-[#b6aeff]" : ""
                }`}
              >
                <GoHome />
              </div>
              <span className="font-inter text-[11px] font-medium tracking-wide">
                Home
              </span>
            </>
          )}
        </NavLink>

        {/* Shop */}
        <NavLink to="/products" className={navItemClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#7047db] to-[#4354e2]"
                />
              )}
              <div
                className={`flex h-8 w-10 items-center justify-center rounded-xl text-xl transition-all ${
                  isActive ? "bg-[#5b47fb]/20 text-[#b6aeff]" : ""
                }`}
              >
                <PiShoppingBagLight />
              </div>
              <span className="font-inter text-[11px] font-medium tracking-wide">
                Shop
              </span>
            </>
          )}
        </NavLink>

        {/* Center Raised Search Action */}
        <Link
          to="/products"
          aria-label="Search products"
          className="group flex flex-col items-center justify-center gap-1 -mt-5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#6d28d9] via-[#5b47fb] to-[#2563eb] text-2xl text-white shadow-[0_8px_22px_rgba(91,71,251,0.55)] transition-transform duration-200 group-active:scale-95">
            <CiSearch />
          </div>
          <span className="font-inter text-[11px] font-medium tracking-wide text-slate-300">
            Search
          </span>
        </Link>

        {/* Cart */}
        <NavLink to="/cart" className={navItemClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#7047db] to-[#4354e2]"
                />
              )}
              <div
                className={`relative flex h-8 w-10 items-center justify-center rounded-xl text-xl transition-all ${
                  isActive ? "bg-[#5b47fb]/20 text-[#b6aeff]" : ""
                }`}
              >
                <CiShoppingCart />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-r from-[#6d28d9] to-[#4f46e5] px-1 text-[10px] font-bold text-white shadow-[0_0_10px_rgba(109,40,217,0.7)]">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </div>
              <span className="font-inter text-[11px] font-medium tracking-wide">
                Cart
              </span>
            </>
          )}
        </NavLink>

        {/* Account / Login */}
        {user ? (
          <div className="flex flex-col items-center justify-center">
            <UserData />
          </div>
        ) : (
          <NavLink to="/login" className={navItemClass}>
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#7047db] to-[#4354e2]"
                  />
                )}
                <div
                  className={`flex h-8 w-10 items-center justify-center rounded-xl text-xl transition-all ${
                    isActive ? "bg-[#5b47fb]/20 text-[#b6aeff]" : ""
                  }`}
                >
                  <CiUser />
                </div>
                <span className="font-inter text-[11px] font-medium tracking-wide">
                  Login
                </span>
              </>
            )}
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default BottomNav;
