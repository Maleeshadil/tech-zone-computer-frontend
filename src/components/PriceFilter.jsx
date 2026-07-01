import React from "react";

const PriceFilter = ({ priceRange, setPriceRange, maxPrice, onClearAll }) => {
  return (
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-5">
      <div className="flex items-center justify-between mb-4 text-[#f5f5f6] font-inter font-semibold">
        <h3 className="font-inter font-semibold tracking-wider text-[#f5f5f6]">
          Filter By
        </h3>
        <button
          onClick={onClearAll}
          className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
        >
          Clear All
        </button>
      </div>

      <h3 className="text-sm font-semibold mb-4 text-[#f5f5f6]">Price Range</h3>

      <input
        type="range"
        min="0"
        max={maxPrice}
        value={priceRange}
        onChange={(e) => setPriceRange(Number(e.target.value))}
        className="w-full accent-blue-600 mb-2 cursor-pointer"
      />

      <div className="flex justify-between mt-4 gap-2 text-[#f5f5f6] font-inter">
        <div className="flex-1 border border-slate-700 rounded-lg p-2 text-center text-xs">
          Rs. 0
        </div>

        <div className="flex-1 border border-slate-700 rounded-lg p-2 text-center text-[#f5f5f6] font-inter text-xs">
          Rs. {Number(priceRange).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
