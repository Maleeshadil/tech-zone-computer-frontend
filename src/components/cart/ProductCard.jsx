import { FiHeart, FiShoppingCart, FiEye, FiStar } from "react-icons/fi";

const formatPrice = (price) => `Rs. ${price.toLocaleString()}`;

const ProductCard = ({ product }) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#173154] bg-[#081224] transition-all duration-300 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_35px_rgba(124,58,237,0.18)]">
      {/* Badge */}
      {product.badge && (
        <div className="absolute z-10 ml-4 mt-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
          {product.badge}
        </div>
      )}

      {/* Wishlist */}
      <button className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#173154] bg-[#081224]/90 text-gray-300 backdrop-blur transition hover:border-purple-500 hover:bg-purple-600 hover:text-white">
        <FiHeart size={18} />
      </button>

      {/* Product Image */}
      <div className="relative overflow-hidden bg-[#0B162C]">
        <img
          src={product.image}
          alt={product.name}
          className="h-60 w-full object-contain p-6 transition duration-500 group-hover:scale-110"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#050B18]/70 opacity-0 transition duration-300 group-hover:opacity-100">
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition hover:scale-110">
            <FiEye size={20} />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5">
        {/* Rating */}
        <div className="mb-3 flex items-center gap-1 text-yellow-400">
          <FiStar className="fill-yellow-400" size={15} />
          <FiStar className="fill-yellow-400" size={15} />
          <FiStar className="fill-yellow-400" size={15} />
          <FiStar className="fill-yellow-400" size={15} />
          <FiStar size={15} />

          <span className="ml-2 text-xs text-gray-400">({product.rating})</span>
        </div>

        {/* Product Name */}
        <h3 className="line-clamp-2 min-h-[56px] text-base font-semibold leading-7 text-white transition group-hover:text-purple-400">
          {product.name}
        </h3>

        {/* Category */}
        <p className="mt-2 text-sm text-gray-500">{product.category}</p>

        {/* Price */}
        <div className="mt-5 flex items-end justify-between">
          <div>
            {product.oldPrice && (
              <p className="text-sm text-gray-500 line-through">
                {formatPrice(product.oldPrice)}
              </p>
            )}

            <p className="text-2xl font-bold text-purple-500">
              {formatPrice(product.price)}
            </p>
          </div>

          {product.stock ? (
            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              In Stock
            </span>
          ) : (
            <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
              Out of Stock
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1B3558] text-gray-300 transition hover:border-purple-500 hover:bg-[#10203B] hover:text-white">
            <FiHeart size={19} />
          </button>

          <button
            disabled={!product.stock}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-semibold transition-all duration-300 ${
              product.stock
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-[1.02]"
                : "cursor-not-allowed bg-[#16253C] text-gray-500"
            }`}
          >
            <FiShoppingCart size={18} />

            {product.stock ? "Add to Cart" : "Unavailable"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
