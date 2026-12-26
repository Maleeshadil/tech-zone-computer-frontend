import React from "react";

const PriceFilter = ({ priceRange, setPriceRange, maxPrice, onClearAll }) => {
  const safeMax = Math.max(1, Number(maxPrice || 1));
  const pct = Math.min(100, Math.max(0, (Number(priceRange || 0) / safeMax) * 100));

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 mb-5 shadow-lg">
      <div className="flex items-center justify-between mb-4 font-inter">
        <h3 className="text-base font-semibold tracking-wide text-white">
          Filter By
        </h3>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs sm:text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <h4 className="text-xs font-semibold uppercase tracking-wider mb-3 text-slate-400">
        Price Range
      </h4>

      <input
        type="range"
        min="0"
        max={safeMax}
        value={priceRange}
        onChange={(e) => setPriceRange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, #5b47fb 0%, #2563eb ${pct}%, #1e293b ${pct}%, #1e293b 100%)`,
        }}
        className="w-full h-1.5 rounded-lg appearance-none accent-[#6c63ff] cursor-pointer mb-2"
      />

      <div className="flex justify-between mt-4 gap-2 text-white font-inter">
        <div className="flex-1 rounded-xl border border-white/10 bg-[#080f20] p-2 text-center text-xs text-slate-300">
          Rs. 0
        </div>

        <div className="flex-1 rounded-xl border border-[#6c63ff]/40 bg-[#080f20] p-2 text-center text-white font-semibold font-inter text-xs">
          Rs. {Number(priceRange).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
