import { BsCart3 } from "react-icons/bs";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getProductBadge } from "../utils/getProductBadge";
import { getFormattedPrice } from "../utils/price-format";
import { useCart } from "../context/useCart.js";
import { useWishlist } from "../context/useWishlist.js";

const ProductListCard = ({ product }) => {
  const badge = getProductBadge(product);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product._id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Link
      to={`/overview/${product._id}`}
      className="flex flex-col md:flex-row gap-6 bg-[#071321] border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors cursor-pointer"
    >
      {/* Image Container with Badge and Wishlist */}
      <div className="relative w-full md:w-52 h-52 shrink-0 bg-[#0e1726]/20 rounded-xl overflow-hidden flex items-center justify-center">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-contain p-2"
        />
        {badge && (
          <span
            className={`absolute top-2 left-2 px-2 py-1 text-xs font-bold rounded-lg ${badge.className}`}
          >
            {badge.text}
          </span>
        )}
        <button
          type="button"
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute right-2 top-2 rounded-full p-1.5 shadow-md hover:scale-110 transition-all cursor-pointer ${
            wishlisted ? "bg-rose-500 text-white" : "bg-white text-red-500"
          }`}
          onClick={handleWishlist}
        >
          {wishlisted ? <FaHeart size={16} /> : <CiHeart size={20} />}
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-inter font-semibold text-white tracking-wide">
            {product.name}
          </h3>
          <p className="text-sm md:text-base text-slate-400 mt-2 font-inter leading-relaxed line-clamp-3">
            {product.description}
          </p>
        </div>
        <div className="flex items-center gap-3 mt-4">
          <span className="text-base font-bold text-white">
            {getFormattedPrice(product.price)}
          </span>
          {product.labelledPrice > product.price && (
            <span className="text-slate-400 line-through text-sm md:text-base">
              {getFormattedPrice(product.labelledPrice)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center">
        <button
          onClick={handleAddToCart}
          className="w-full md:w-auto px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex gap-2 items-center justify-center transition-colors font-inter font-medium tracking-wider"
        >
          <BsCart3 size={18} />
          Add To Cart
        </button>
      </div>
    </Link>
  );
};

export default ProductListCard;
