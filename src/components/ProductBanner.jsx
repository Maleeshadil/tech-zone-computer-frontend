import { GoHome } from "react-icons/go";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

const ProductBanner = () => {
  return (
    <section className="relative overflow-hidden w-full min-h-[200px] md:min-h-[300px] bg-[#00010a] text-[#f5f5f6] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="product.png"
          alt="product Background"
          className="w-full h-full object-cover lg:object-contain lg:object-right"
        />
        <div className="absolute inset-0 bg-black/60 lg:bg-black/20"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-14 lg:py-0 lg:grid lg:grid-cols-2 gap-4 items-center">
        {/* LEFT CONTENT */}
        <div className="pr-2">
          <div className="w-full flex">
            <span
              className="
                inline-flex items-center gap-1
                text-[10px] md:text-[14px]
                font-inter
                bg-blue-900/40
                text-blue-400
                px-3 md:px-4
                py-1.5 md:py-2
                rounded-full
                border border-blue-500/30
                backdrop-blur-sm
              "
            >
              <GoHome size={14} className="md:w-4 md:h-4" />

              <Link
                to="/"
                className="hover:text-white transition-colors duration-300 text-sm"
              >
                Home
              </Link>

              <MdKeyboardArrowRight
                size={16}
                className="md:w-5 md:h-5 text-white/70"
              />

              <Link
                to="/reviews"
                className="hover:text-white transition-colors duration-300 text-sm"
              >
                Products
              </Link>
            </span>
          </div>

          <h1 className="mt-5 text-[32px] md:text-5xl lg:text-6xl font-bold font-inter leading-tight">
            All <span className="home-header-section-h1">Products</span>
          </h1>

          <p className="mt-6 text-gray-400 text-base font-intern leading-relaxed max-w-md">
            Browse our wide range of computer products and accessories
          </p>
        </div>

        {/* Empty right column for desktop spacing */}
        <div className="hidden lg:block"></div>
      </div>
    </section>
  );
};

export default ProductBanner;
