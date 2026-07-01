import { Link, useNavigate } from "react-router-dom";
import { getProductBadge } from "../utils/getProductBadge";
import { getFormattedPrice } from "../utils/price-format";
import { CiHeart } from "react-icons/ci";
import { BsCart3 } from "react-icons/bs";

const ProductCard = ({ product }) => {
  const badge = getProductBadge(product);
  const navigate = useNavigate();

  const handleViewDetails = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/overview/${product._id}`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Wishlist:", product._id);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Add To Cart:", product._id);
  };

  return (
    <Link
      to={`/overview/${product._id}`}
      className="group w-full bg-[#051122] relative flex flex-col overflow-hidden  hover:[&_.primary-image]:opacity-0 active:[&_.primary-image]:opacity-0 border-2 border-[#0a182f] rounded-lg shadow-lg cursor-pointer transition-transform hover:scale-105"
    >
      <div className="relative w-full h-[220px] sm:h-[260px] lg:h-[280px]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className="primary-image absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          />
        )}
        {badge && (
          <span
            className={`absolute top-2 left-2 px-2 py-1 text-sm font-bold rounded-lg ${badge.className}`}
          >
            {badge.text}
          </span>
        )}
        <button
          className="absolute right-2 top-2 bg-white rounded-full p-1 shadow-md hover:scale-110 transition-transform group/wish"
          onClick={handleWishlist}
        >
          <CiHeart size={20} className="text-red-500 group-hover/wish:fill-red-500 transition-colors" />
        </button>
      </div>
      <div className="p-4 flex flex-1 flex-col">
        <div className="space-y-1">
          <p className="mb-2 text-xs font-inter tracking-wider text-gray-600 uppercase">
            {product.category}
          </p>
          <h3 className="text-base font-inter font-semibold text-[#FBFBFB] line-clamp-2 tracking-wide">
            {product.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <p className="text-base font-bold text-[#d8d9df]">
            {getFormattedPrice(product.price)}
          </p>
          {product.labelledPrice > product.price && (
            <p className="text-gray-400 line-through text-sm">
              {getFormattedPrice(product.labelledPrice)}
            </p>
          )}
        </div>
        <div className="mt-auto pt-4 flex gap-2">
          <button
            className="
              flex
              w-11
              h-11
              items-center
              justify-center
              rounded-xl
              border
              border-[#10213c]
              text-white
              transition
              hover:border-[#3988F1]
              hover:text-[#3988F1]
            "
            onClick={handleAddToCart}
          >
            <BsCart3 className="text-white " size={20} />
          </button>

          <button
            onClick={handleViewDetails}
            className="
              flex-1
              rounded-lg
              view-btn
              py-2.5
              font-medium
              text-white
              tracking-wide
              transition
              hover:opacity-90
            "
          >
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
};

//#0e1d33

export default ProductCard;
