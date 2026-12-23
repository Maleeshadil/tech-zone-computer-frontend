import { IoIosArrowForward } from "react-icons/io";
import { BiShoppingBag } from "react-icons/bi";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ChooseCard from "../components/ChooseCard";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import BrandSection from "../components/BrandSection";
import TestimonialsSection from "../components/TestimonialsSection";
import PromoBanner from "../components/PromoBanner";

const HomePage = () => {
  const [count, setCount] = useState(0);

  // Counter Animation
  useEffect(() => {
    let start = 0;
    const end = 5000;
    const duration = 2000; // 2 seconds
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <section className="relative overflow-hidden w-full min-h-[300px] md:min-h-[500px] bg-[#00010a] text-[#f5f5f6] flex items-center">
        <div className="absolute inset-0 bg-black/40 lg:hidden"></div>
        <div className="w-full max-w-7xl mx-auto px-4 lg:grid lg:grid-cols-2 gap-4 items-center relative">
          {/* Badge */}
          <div className="pr-2 relative z-10 ">
            <span className="text-[10px] md:text-sm font-inter bg-blue-900/40 text-blue-400 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-blue-500/30">
              #1 Computer Store in Sri Lanka
            </span>

            <h1 className="mt-4 text-[26px] md:text-5xl lg:text-6xl font-bold font-inter leading-tight">
              Power Your Setup <br />
              with <span className="home-header-section-h1">Tech Zone</span>
            </h1>
            <p className="mt-4 text-gray-400 text-sm font-inter md:text-base leading-relaxed">
              High-performance laptops, gaming PCs, graphics cards, <br></br>and
              accessories at the best prices.
            </p>

            <div className="mt-4 flex gap-2 md:gap-4">
              <Link
                to="/products"
                className="flex items-center gap-1 md:gap-2 whitespace-nowrap home-shop-now-btn-bg text-white px-3 md:px-6 py-2 md:py-3 rounded-lg text-[10px] md:text-base font-inter font-medium tracking-[1px] hover:opacity-90 transition-opacity"
              >
                <BiShoppingBag size={16} className="md:w-5 md:h-5" />
                Shop Now
              </Link>

              <Link
                to="/products"
                className="flex items-center gap-1 md:gap-2 whitespace-nowrap border border-white/20 text-white px-3 md:px-6 py-2 md:py-3 rounded-lg text-[10px] md:text-base font-inter font-medium tracking-[1px] hover:bg-white/5 transition-colors"
              >
                Explore Products
                <IoIosArrowForward size={16} className="md:w-5 md:h-5" />
              </Link>
            </div>

            {/* STATS */}
            <div className="mt-4 grid grid-cols-4 gap-2  text-[10px] md:text-xs text-gray-300">
              <div>
                <h3 className="text-sm md:text-lg font-bold text-white">
                  {count >= 5000 ? "5000+" : count}
                </h3>
                <p className="tracking-wider font-inter">Happy Customers</p>
              </div>

              <div>
                <h3 className="text-sm md:text-lg font-bold text-white">
                  100%
                </h3>
                <p className="tracking-wider font-inter">Original</p>
              </div>

              <div>
                <h3 className="text-sm md:text-lg font-bold text-white">
                  1 Year
                </h3>
                <p className="tracking-wider font-inter">Warranty</p>
              </div>

              <div>
                <h3 className="text-sm md:text-lg font-bold text-white">
                  Fast
                </h3>
                <p className="tracking-wider font-inter">Delivery</p>
              </div>
            </div>
          </div>

          {/* RIGHT - Image */}
          <div className="absolute inset-0 lg:relative flex justify-center lg:justify-end items-center opacity-30 lg:opacity-100">
            <img
              src="Header-3.png"
              alt="Gaming Setup"
              className="w-full h-full lg:h-[400px] object-cover lg:object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>
      <div className="w-full bg-[#070f1f]">
        <ChooseCard />
      </div>
      <FeaturedProducts />
      <CategorySection />
      <PromoBanner />
      <BrandSection />
      <TestimonialsSection />
    </div>
  );
};

export default HomePage;
