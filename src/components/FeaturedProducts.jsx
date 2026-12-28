import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import HomeProductCard from "./HomeProductCard";
import api from "../utils/api";
import ThreeDotsAnimation from "./ThreeDotsAnimation";
import { useRealtimeEvent } from "../utils/useRealtimeEvent.js";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeatured = useCallback(() => {
    api
      .get("/products", { params: { limit: 8, sortBy: "newest" } })
      .then((res) => setProducts(res.data.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchFeatured();
  }, [fetchFeatured]);

  useRealtimeEvent("products:updated", fetchFeatured);

  return (
    <section className="bg-[#080E1F] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-lg md:text-2xl font-bold text-white font-inter">
              Featured <span className="home-header-section-h1 font-cormorant">Products</span>
            </h2>
            <p className="text-gray-400 mt-2 text-base font-inter">
              Handpicked top-performing gear for every setup
            </p>
          </div>
          <Link
            to="/products"
            className="hidden md:flex items-center gap-1 text-sm font-inter text-blue-400 hover:text-blue-300 transition-colors"
          >
            View All <IoIosArrowForward size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <ThreeDotsAnimation />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <HomeProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-8 flex justify-center md:hidden">
          <Link
            to="/products"
            className="flex items-center gap-1 text-sm font-inter text-blue-400 hover:text-blue-300 transition-colors"
          >
            View All Products <IoIosArrowForward size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
