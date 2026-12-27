import { BsCart3 } from "react-icons/bs";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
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
    <article className="group relative flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0E172D] via-[#091224] to-[#060D1A] p-4 sm:p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:border-[#6c63ff]/55 hover:shadow-[0_14px_30px_-12px_rgba(91,71,251,0.3)]">
      {/* Image Container with Badge and Wishlist */}
      <div className="relative w-full sm:w-52 aspect-[4/3] shrink-0 rounded-xl overflow-hidden bg-[#070E1D] flex items-center justify-center p-2">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <span
            className={`pointer-events-none absolute top-2.5 left-2.5 rounded-lg px-2.5 py-1 text-[11px] font-bold shadow-md backdrop-blur-sm ${badge.className}`}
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
          onClick={handleWishlist}
          className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 active:scale-95 ${wishlisted
            ? "border-rose-400/70 bg-rose-500/20 text-rose-400 shadow-[0_0_14px_rgba(244,63,94,0.35)]"
            : "border-white/15 bg-[#080E1F]/80 text-slate-300 hover:border-rose-400/60 hover:bg-rose-500/20 hover:text-rose-400"
            }`}
        >
          {wishlisted ? <FaHeart size={14} /> : <CiHeart size={18} />}
        </button>
      </div>

      {/* Info & Actions */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="truncate font-inter text-[11px] font-semibold uppercase tracking-widest text-[#8b9dff]">
              {product.category}
            </span>
            {product.brand && (
              <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-inter text-[10px] font-medium text-slate-300">
                {product.brand}
              </span>
            )}
          </div>

          <h3 className="font-inter text-base sm:text-lg font-semibold text-white tracking-wide line-clamp-2">
            <Link
              to={`/overview/${product._id}`}
              className="transition-colors group-hover:text-indigo-200 after:absolute after:inset-0 after:z-[1] after:content-['']"
            >
              {product.name}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-slate-400 mt-2 font-inter leading-relaxed line-clamp-2 sm:line-clamp-3">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="numeric font-inter text-lg font-bold text-white">
              {getFormattedPrice(product.price)}
            </span>
            {product.labelledPrice > product.price && (
              <span className="numeric font-inter text-xs text-slate-400 line-through">
                {getFormattedPrice(product.labelledPrice)}
              </span>
            )}
          </div>

          <div className="relative z-10 flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#6c63ff]/70 hover:bg-[#5b47fb]/20 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer active:scale-95"
            >
              <BsCart3 size={16} />
              Add To Cart
            </button>

            <span
              aria-hidden="true"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b47fb] via-[#4346e8] to-[#2563eb] px-4 py-2.5 font-inter text-xs sm:text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(91,71,251,0.65)] transition-all duration-300 group-hover:brightness-110"
            >
              View Details
              <IoIosArrowForward size={14} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductListCard;
