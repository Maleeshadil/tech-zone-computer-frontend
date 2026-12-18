import { FiHeart, FiShoppingCart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useCart } from "../../context/useCart.js";

const products = [
  {
    id: 1,
    name: "ASUS Dual GeForce",
    subtitle: "RTX 4060 OC 8GB",
    image: "https://placehold.co/300x200/0d0d1a/FFFFFF?text=RTX+4060",
    price: 187900,
  },
  {
    id: 2,
    name: "ZOTAC Gaming GeForce",
    subtitle: "RTX 4060 Twin Edge",
    image: "https://placehold.co/300x200/0d0d1a/FFFFFF?text=ZOTAC",
    price: 187900,
  },
  {
    id: 3,
    name: "PNY GeForce RTX 4060",
    subtitle: "XLR8 Gaming VERTO",
    image: "https://placehold.co/300x200/0d0d1a/FFFFFF?text=PNY",
    price: 179900,
  },
  {
    id: 4,
    name: "Samsung 980 PRO",
    subtitle: "1TB NVMe SSD",
    image: "https://placehold.co/300x200/0d0d1a/FFFFFF?text=SSD",
    price: 38900,
  },
  {
    id: 5,
    name: "Cooler Master MWE 650",
    subtitle: "650W 80+ Bronze PSU",
    image: "https://placehold.co/300x200/0d0d1a/FFFFFF?text=PSU",
    price: 24900,
  },
  {
    id: 6,
    name: "Corsair 4000D Airflow",
    subtitle: "ATX Mid-Tower Case",
    image: "https://placehold.co/300x200/0d0d1a/FFFFFF?text=Case",
    price: 34900,
  },
];

const RecommendedProducts = () => {
  const { addToCart } = useCart();

  const fmt = (n) => `Rs. ${n.toLocaleString()}`;

  return (
    <section className="mt-14">
      {/* Title */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Recommended for You</h2>
        <div className="flex items-center gap-2">
          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2a3e] text-gray-400 hover:border-purple-500 hover:text-white transition">
            <FiChevronLeft size={16} />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2a3e] text-gray-400 hover:border-purple-500 hover:text-white transition">
            <FiChevronRight size={16} />
          </button>
          <span className="text-sm text-gray-400 hover:text-white cursor-pointer transition">All</span>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="group relative rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] overflow-hidden hover:border-purple-500/50 transition"
          >
            {/* Wishlist */}
            <button className="absolute top-3 right-3 z-10 text-gray-500 hover:text-purple-400 transition">
              <FiHeart size={17} />
            </button>

            {/* Image */}
            <div className="bg-[#13132a] p-4 flex items-center justify-center h-36">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full object-contain group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* Info */}
            <div className="p-3">
              <p className="text-sm font-semibold text-white leading-snug">{product.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{product.subtitle}</p>

              <div className="flex items-center justify-between mt-3">
                <span className="text-sm font-bold text-white">{fmt(product.price)}</span>
                <button
                  onClick={() => addToCart(product, 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1a1a2e] hover:bg-purple-600 text-gray-400 hover:text-white transition"
                >
                  <FiShoppingCart size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendedProducts;
