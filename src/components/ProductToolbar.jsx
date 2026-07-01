import { TbLayoutGrid } from "react-icons/tb";
import { CiBoxList } from "react-icons/ci";
import ViewToggle from "./ViewToggle";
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
    <div className="bg-[#071321] border border-slate-800 rounded-xl p-4 mb-6 mx-4 sm:mx-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-300">
          {totalProducts === 0 ? (
            "No products found"
          ) : (
            <>
              Showing <span className="font-semibold text-white">{start}-{end}</span> of{" "}
              <span className="font-semibold text-white">{totalProducts}</span> products
            </>
          )}
        </p>

        <div className="flex items-center gap-3">
          <span className="text-[#f5f5f6] font-inter text-sm">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="
              bg-slate-900
              border
              border-slate-700
              rounded-lg
              px-4
              py-2
              text-[#f5f5f6]
              font-inter
            "
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price Low To High</option>
            <option value="price-high">Price High To Low</option>
            <option value="name">Name A-Z</option>
          </select>

          <span className="text-[#f5f5f6] font-inter text-sm ">View:</span>
          <ViewToggle view={view} setView={setView} />
        </div>
      </div>
    </div>
  );
};

export default ProductToolbar;
