import { useState, useMemo } from "react";
import { IoSearchOutline } from "react-icons/io5";
import ProductCard from "../components/ProductCard";
import ProductBanner from "../components/ProductBanner";
import ProductGrid from "../components/ProductGrid";
import ProductFeatures from "../components/ProductFeatures";
import ProductToolbar from "../components/ProductToolbar";
import ProductSidebar from "../components/ProductSidebar";
import MobileFilterDrawer from "../components/MobileFilterDrawer";
import productsData from "../../data/Product";

const ProductsPage = () => {
  const [openFilter, setOpenFilter] = useState(false);
  const [view, setView] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  const products = useMemo(() => {
    let filteredProducts = [...productsData];

    // Filter by search query
    if (searchQuery) {
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        return filteredProducts.sort((a, b) => a.price - b.price);

      case "price-high":
        return filteredProducts.sort((a, b) => b.price - a.price);

      case "name":
        return filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

      default:
        return filteredProducts;
    }
  }, [sortBy, searchQuery]);

  return (
    <div className="w-full">
      <ProductBanner />
      <div className="bg-[#080E1F] ">
        <ProductFeatures />

        {/* Search Bar */}
        <div className="mx-4 sm:mx-6 mb-6">
          <div className="relative">
            <IoSearchOutline
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#071321] border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-600 transition-colors"
            />
          </div>
        </div>

        <button
          onClick={() => setOpenFilter(true)}
          className="lg:hidden w-full mb-4 py-3 rounded-xl bg-blue-600 text-white font-semibold mx-4 sm:mx-6"
        >
          Filters
        </button>

        <div className="flex gap-6">
          <ProductSidebar />

          <div className="flex-1">
            <ProductToolbar
              totalProducts={products.length}
              view={view}
              setView={setView}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            <ProductGrid products={products} view={view} />
          </div>
        </div>

        <MobileFilterDrawer open={openFilter} setOpen={setOpenFilter} />
      </div>
    </div>
  );
};

export default ProductsPage;
