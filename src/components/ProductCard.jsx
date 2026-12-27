import { Link } from "react-router-dom";
import { getProductBadge } from "../utils/getProductBadge";
import { getFormattedPrice } from "../utils/price-format";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { BsCart3 } from "react-icons/bs";
import { IoIosArrowForward } from "react-icons/io";
import { useCart } from "../context/useCart.js";
import { useWishlist } from "../context/useWishlist.js";

const ProductCard = ({ product }) => {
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
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E172D] via-[#091224] to-[#060D1A] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6c63ff]/55 hover:shadow-[0_18px_36px_-12px_rgba(91,71,251,0.35)] focus-within:ring-2 focus-within:ring-[#6c63ff]/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#5b47fb]/10 via-transparent to-[#2563eb]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Media */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070E1D] p-2">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain p-2 opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#091224]/90 to-transparent"
        />

        {badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-bold shadow-md backdrop-blur-sm ${badge.className}`}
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
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 active:scale-95 ${wishlisted
            ? "border-rose-400/70 bg-rose-500/20 text-rose-400 shadow-[0_0_16px_rgba(244,63,94,0.35)]"
            : "border-white/15 bg-[#080E1F]/80 text-slate-300 hover:border-rose-400/60 hover:bg-rose-500/20 hover:text-rose-400"
            }`}
        >
          {wishlisted ? <FaHeart size={15} /> : <CiHeart size={19} />}
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-inter text-[11px] font-semibold uppercase tracking-widest text-[#8b9dff]">
            {product.category}
          </span>
          {product.brand && (
            <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-inter text-[10px] font-medium text-slate-300">
              {product.brand}
            </span>
          )}
        </div>

        <h3 className="font-inter text-sm font-semibold leading-snug text-[#f5f5f6] line-clamp-2">
          <Link
            to={`/overview/${product._id}`}
            className="transition-colors group-hover:text-white focus-visible:outline-none after:absolute after:inset-0 after:z-[1] after:content-['']"
          >
            {product.name}
          </Link>
        </h3>

        {/* Price */}
        <div className="mt-1 flex flex-wrap items-baseline gap-2">
          <p className="numeric font-inter text-base font-bold text-white">
            {getFormattedPrice(product.price)}
          </p>
          {product.labelledPrice > product.price && (
            <p className="numeric font-inter text-xs text-slate-400 line-through">
              {getFormattedPrice(product.labelledPrice)}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-3">
          <button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            onClick={handleAddToCart}
            className="relative z-10 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-slate-200 transition-all duration-200 hover:border-[#6c63ff]/70 hover:bg-[#5b47fb]/20 hover:text-white active:scale-95"
          >
            <BsCart3 size={17} />
          </button>

          <span
            aria-hidden="true"
            className="flex flex-1 h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b47fb] via-[#4346e8] to-[#2563eb] px-3.5 font-inter text-sm font-semibold tracking-wide text-white shadow-[0_6px_18px_-6px_rgba(91,71,251,0.65)] transition-all duration-300 group-hover:brightness-110"
          >
            View Details
            <IoIosArrowForward
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
