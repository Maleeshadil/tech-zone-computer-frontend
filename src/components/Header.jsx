import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { BiCart } from "react-icons/bi";
import { FiHeart, FiTrash2, FiShoppingCart } from "react-icons/fi";
import UserData from "./UserData";
import { useCart } from "../context/useCart.js";
import { useWishlist } from "../context/useWishlist.js";
import { getFormattedPrice } from "../utils/price-format.js";

const Header = () => {
  const { cartCount, addToCart } = useCart();
  const { wishlistItems, wishlistCount, removeFromWishlist, clearWishlist } =
    useWishlist();

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const wishlistRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wishlistRef.current && !wishlistRef.current.contains(event.target)) {
        setWishlistOpen(false);
      }
    };
    if (wishlistOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wishlistOpen]);

  return (
    <div className="w-full top-0 h-[70px] main-header-bg relative lg:flex items-center justify-center shrink-0 border-b-2 border-white/10">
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

      <div className="hidden lg:flex items-center gap-3 absolute right-10">
        <UserData />

        {/* Wishlist Icon + Dropdown */}
        <div className="relative" ref={wishlistRef}>
          <button
            type="button"
            aria-label="Wishlist"
            aria-expanded={wishlistOpen}
            onClick={() => setWishlistOpen((prev) => !prev)}
            className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#0F172E] to-[#080E1F] text-[#e6ebee] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-400/60 hover:text-rose-300 hover:shadow-[0_8px_20px_-6px_rgba(244,63,94,0.35)] cursor-pointer"
          >
            <FiHeart className="text-lg transition-transform duration-300 group-hover:scale-105" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white ring-2 ring-[#060d1c] shadow-md">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </button>

          {wishlistOpen && (
            <div className="absolute top-full right-0 mt-2 w-80 rounded-2xl border border-white/10 bg-[#0b1224] shadow-2xl shadow-black/70 overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#101832]">
                <div className="flex items-center gap-2">
                  <FiHeart size={15} className="text-rose-400" />
                  <span className="text-sm font-semibold text-white font-inter">
                    Wishlist ({wishlistCount})
                  </span>
                </div>
                {wishlistCount > 0 && (
                  <button
                    type="button"
                    onClick={clearWishlist}
                    className="text-xs text-slate-400 hover:text-rose-400 transition cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {wishlistItems.length === 0 ? (
                <div className="p-6 text-center space-y-3">
                  <FiHeart size={28} className="mx-auto text-slate-500" />
                  <p className="text-sm font-medium text-slate-300">
                    Your wishlist is empty
                  </p>
                  <Link
                    to="/products"
                    onClick={() => setWishlistOpen(false)}
                    className="inline-block rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-4 py-2 text-xs font-semibold text-white transition"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="max-h-72 overflow-y-auto dark-scrollbar divide-y divide-white/5">
                  {wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 hover:bg-white/[0.03] transition"
                    >
                      <Link
                        to={`/overview/${item.id}`}
                        onClick={() => setWishlistOpen(false)}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080f20] p-1"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/overview/${item.id}`}
                          onClick={() => setWishlistOpen(false)}
                          className="block truncate text-xs font-semibold text-white hover:text-indigo-300"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs font-bold text-purple-300 mt-0.5">
                          {getFormattedPrice(item.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          title="Add to cart"
                          onClick={() =>
                            addToCart(
                              {
                                _id: item.id,
                                name: item.name,
                                price: item.price,
                                images: [item.image],
                                category: item.category,
                                brand: item.brand,
                              },
                              1,
                            )
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-[#6c63ff] hover:text-white cursor-pointer"
                        >
                          <FiShoppingCart size={13} />
                        </button>
                        <button
                          type="button"
                          title="Remove from wishlist"
                          onClick={() => removeFromWishlist(item.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-rose-500/50 hover:text-rose-400 cursor-pointer"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Cart Icon */}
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
