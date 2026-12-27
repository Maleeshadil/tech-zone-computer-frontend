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
          <span className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-md ${badge.className}`}>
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
          className={`absolute top-3 right-3 backdrop-blur-sm border rounded-full p-1.5 transition-all cursor-pointer ${wishlisted
            ? "bg-rose-500/20 border-rose-400/70 text-rose-400"
            : "bg-[#0b1627]/80 border-white/10 text-gray-300 hover:border-red-400/50 hover:text-red-400"
            }`}
        >
          {wishlisted ? <FaHeart size={16} /> : <CiHeart size={18} />}
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <p className="text-[10px] font-inter tracking-widest text-blue-400/70 uppercase">
          {product.category}
        </p>

        <h3 className="text-sm font-inter font-semibold text-[#e8eaf0] line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-base font-bold text-white">
            {getFormattedPrice(product.price)}
          </span>
          {product.labelledPrice > product.price && (
            <span className="text-xs text-gray-500 line-through">
              {getFormattedPrice(product.labelledPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto pt-3 flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center w-10 h-10 rounded-xl border border-[#10213c] text-gray-400 hover:border-blue-500 hover:text-blue-400 transition-all"
          >
            <BsCart3 size={17} />
          </button>

          <span className="flex-1 flex items-center justify-center gap-1 home-shop-now-btn-bg rounded-xl py-2 text-sm font-inter font-medium text-white tracking-wide hover:opacity-90 transition-opacity">
            View Details
            <IoIosArrowForward size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default HomeProductCard;
