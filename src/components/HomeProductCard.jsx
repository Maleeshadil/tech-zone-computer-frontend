import { Link } from "react-router-dom";
import { getProductBadge } from "../utils/getProductBadge";
import { getFormattedPrice } from "../utils/price-format";
import { BsCart3 } from "react-icons/bs";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { useCart } from "../context/useCart.js";
import { useWishlist } from "../context/useWishlist.js";

const HomeProductCard = ({ product }) => {
  const badge = getProductBadge(product);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link
      to={`/overview/${product._id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#0f2040] bg-gradient-to-b from-[#0b1627] to-[#060e1c] shadow-lg hover:border-blue-500/40 hover:shadow-blue-900/20 hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070E1D] p-2">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-contain p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        {/* Badge */}
        {badge && (
          <span
            className={`absolute top-2 left-2 sm:top-3 sm:left-3 px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold rounded-md ${badge.className}`}
          >
            {badge.text}
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          onClick={handleWishlist}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 backdrop-blur-sm border rounded-full p-1 sm:p-1.5 transition-all cursor-pointer ${
            wishlisted
              ? "bg-rose-500/20 border-rose-400/70 text-rose-400"
              : "bg-[#0b1627]/80 border-white/10 text-gray-300 hover:border-red-400/50 hover:text-red-400"
          }`}
        >
          {wishlisted ? <FaHeart size={14} /> : <CiHeart size={16} />}
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-2.5 sm:p-4 gap-1.5 sm:gap-2 min-w-0">
        <p className="truncate text-[9px] sm:text-[10px] font-inter tracking-widest text-blue-400/70 uppercase">
          {product.category}
        </p>

        <h3 className="min-h-[2.1rem] sm:min-h-[2.5rem] text-xs sm:text-sm font-inter font-semibold text-[#e8eaf0] line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mt-0.5 sm:mt-1">
          <span className="text-sm sm:text-base font-bold text-white">
            {getFormattedPrice(product.price)}
          </span>
          {product.labelledPrice > product.price && (
            <span className="text-[11px] sm:text-xs text-gray-500 line-through">
              {getFormattedPrice(product.labelledPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto pt-2 sm:pt-3 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            onClick={handleAddToCart}
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-lg sm:rounded-xl border border-[#10213c] text-gray-400 hover:border-blue-500 hover:text-blue-400 transition-all cursor-pointer"
          >
            <BsCart3 size={15} className="sm:w-[17px] sm:h-[17px]" />
          </button>

          <span className="flex-1 h-8 sm:h-10 flex items-center justify-center gap-1 home-shop-now-btn-bg rounded-lg sm:rounded-xl px-2 sm:px-3 text-[11px] sm:text-sm font-inter font-medium text-white tracking-wide whitespace-nowrap hover:opacity-90 transition-opacity">
            View Details
            <IoIosArrowForward size={13} className="sm:w-[15px] sm:h-[15px]" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default HomeProductCard;
