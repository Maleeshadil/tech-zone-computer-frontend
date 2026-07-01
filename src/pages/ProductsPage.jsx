import { useState, useEffect, useMemo } from "react";
import { IoSearchOutline } from "react-icons/io5";
import ProductCard from "../components/ProductCard";
import ProductBanner from "../components/ProductBanner";
import ProductGrid from "../components/ProductGrid";
import ProductFeatures from "../components/ProductFeatures";
import ProductToolbar from "../components/ProductToolbar";
import ProductSidebar from "../components/ProductSidebar";
import MobileFilterDrawer from "../components/MobileFilterDrawer";
import api from "../utils/api";
import ThreeDotsAnimation from "../components/ThreeDotsAnimation";

const ProductsPage = () => {
  const [openFilter, setOpenFilter] = useState(false);
  const [view, setView] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  
  // All products data used ONLY for filter counts
  const [productsData, setProductsData] = useState([]);
  const [loadingCounts, setLoadingCounts] = useState(true);

  // Paginated products data displayed on the active page
  const [paginatedProducts, setPaginatedProducts] = useState([]);
  const [gridLoading, setGridLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(1000000);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [availability, setAvailability] = useState({ inStock: true, outOfStock: true });

  // Fetch all products ONCE on mount for filter metadata/counts
  useEffect(() => {
    const fetchAllProductsForCounts = async () => {
      try {
        setLoadingCounts(true);
        const response = await api.get("/products", { params: { all: true } });
        const data = response.data.data || [];
        setProductsData(data);

        // Dynamically set max price from products if any exist
        if (data.length > 0) {
          const maxPriceFound = Math.max(...data.map((p) => p.price));
          setPriceRange(maxPriceFound > 0 ? maxPriceFound : 1000000);
        }
      } catch (error) {
        console.error("Failed to fetch all products for counts:", error);
        setProductsData([]);
      } finally {
        setLoadingCounts(false);
      }
    };

    fetchAllProductsForCounts();
  }, []);

  // Reset to page 1 when any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, selectedBrands, availability, sortBy]);

  // Fetch paginated products from the backend when page or filters change
  useEffect(() => {
    const fetchPaginatedProducts = async () => {
      try {
        setGridLoading(true);
        const params = {
          page: currentPage,
          limit: 9,
          search: searchQuery || undefined,
          category: selectedCategory !== "All" ? selectedCategory : undefined,
          maxPrice: priceRange,
          brands: selectedBrands.length > 0 ? selectedBrands.join(",") : undefined,
          inStock: availability.inStock,
          outOfStock: availability.outOfStock,
          sortBy: sortBy,
        };
        const response = await api.get("/products", { params });
        setPaginatedProducts(response.data.data || []);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotalProducts(response.data.pagination?.total || 0);
      } catch (error) {
        console.error("Error fetching paginated products:", error);
        setPaginatedProducts([]);
        setTotalPages(1);
        setTotalProducts(0);
      } finally {
        setGridLoading(false);
      }
    };

    fetchPaginatedProducts();
  }, [currentPage, searchQuery, selectedCategory, priceRange, selectedBrands, availability, sortBy]);

  // Dynamic max price
  const maxPrice = useMemo(() => {
    if (productsData.length === 0) return 1000000;
    const max = Math.max(...productsData.map((p) => p.price));
    return max > 0 ? max : 1000000;
  }, [productsData]);

  // Dynamic counts for category & brand matching
  const filterCounts = useMemo(() => {
    const counts = {
      categories: {},
      brands: {},
      inStock: 0,
      outOfStock: 0,
      total: productsData.length,
    };

    productsData.forEach((product) => {
      // Category
      const cat = product.category || "Others";
      counts.categories[cat] = (counts.categories[cat] || 0) + 1;

      // Brand
      const brand = product.brand || "Others";
      counts.brands[brand] = (counts.brands[brand] || 0) + 1;

      // Availability
      if (product.isAvailable) {
        counts.inStock++;
      } else {
        counts.outOfStock++;
      }
    });

    return counts;
  }, [productsData]);

  const handleClearAllFilters = () => {
    setSelectedCategory("All");
    setPriceRange(maxPrice);
    setSelectedBrands([]);
    setAvailability({ inStock: true, outOfStock: true });
    setSearchQuery("");
  };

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
          <ProductSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedBrands={selectedBrands}
            setSelectedBrands={setSelectedBrands}
            availability={availability}
            setAvailability={setAvailability}
            filterCounts={filterCounts}
            maxPrice={maxPrice}
            onClearAll={handleClearAllFilters}
          />

          <div className="flex-1 flex flex-col justify-between min-h-[500px]">
            <div>
              <ProductToolbar
                totalProducts={totalProducts}
                view={view}
                setView={setView}
                sortBy={sortBy}
                setSortBy={setSortBy}
                currentPage={currentPage}
                limit={9}
              />

              {gridLoading || loadingCounts ? (
                <div className="flex justify-center items-center min-h-[300px]">
                  <ThreeDotsAnimation />
                </div>
              ) : (
                <ProductGrid products={paginatedProducts} view={view} />
              )}
            </div>

            {/* Pagination Controls */}
            {!gridLoading && !loadingCounts && totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12 mb-8">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                    currentPage === 1
                      ? "border-slate-800 text-slate-600 cursor-not-allowed"
                      : "border-slate-800 text-slate-300 hover:bg-blue-600 hover:border-blue-600 hover:text-white"
                  }`}
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold border transition-all ${
                      currentPage === pageNum
                        ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/30"
                        : "border-slate-800 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                    currentPage === totalPages
                      ? "border-slate-800 text-slate-600 cursor-not-allowed"
                      : "border-slate-800 text-slate-300 hover:bg-blue-600 hover:border-blue-600 hover:text-white"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>

        <MobileFilterDrawer
          open={openFilter}
          setOpen={setOpenFilter}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          availability={availability}
          setAvailability={setAvailability}
          filterCounts={filterCounts}
          maxPrice={maxPrice}
          onClearAll={handleClearAllFilters}
        />
      </div>
    </div>
  );
};

export default ProductsPage;
