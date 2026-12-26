import React from "react";

const ProductToolbar = ({
  totalProducts = 0,
  view,
  setView,
  sortBy,
  setSortBy,
  currentPage = 1,
  limit = 9,
}) => {
  const start = totalProducts === 0 ? 0 : (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, totalProducts);

  return (
    <div className="mx-4 sm:mx-6 mb-6 rounded-2xl border border-white/10 bg-[#0b1224] p-3.5 sm:p-4 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <p className="text-xs sm:text-sm text-slate-300 font-inter">
          {totalProducts === 0 ? (
            "No products found"
          ) : (
            <>
              Showing{" "}
              <span className="font-semibold text-white">
                {start}-{end}
              </span>{" "}
              of <span className="font-semibold text-white">{totalProducts}</span>{" "}
              products
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <span className="text-xs sm:text-sm font-medium text-slate-400 font-inter whitespace-nowrap">
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="w-full sm:w-auto rounded-xl border border-white/10 bg-[#080f20] px-3 sm:px-3.5 py-2 text-xs sm:text-sm text-white font-inter focus:border-[#6c63ff] focus:outline-none cursor-pointer"
            >
              <option value="newest" className="bg-[#080f20]">
                Newest First
              </option>
              <option value="price-low" className="bg-[#080f20]">
                Price: Low to High
              </option>
              <option value="price-high" className="bg-[#080f20]">
                Price: High to Low
              </option>
              <option value="name" className="bg-[#080f20]">
                Name: A-Z
              </option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-xs sm:text-sm font-medium text-slate-400 font-inter">
              View:
            </span>
            <ViewToggle view={view} setView={setView} />
          </div>
        </div>
      </div>
    </div>
  );
};

import ViewToggle from "./ViewToggle";

export default ProductToolbar;
