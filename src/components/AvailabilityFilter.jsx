import React from "react";

const AvailabilityFilter = ({ availability, setAvailability, filterCounts }) => {
  const handleToggle = (type) => {
    setAvailability((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const inStockCount = filterCounts?.inStock || 0;
  const outOfStockCount = filterCounts?.outOfStock || 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 mb-6 shadow-lg">
      <h3 className="text-base font-semibold mb-4 text-white font-inter tracking-wide">
        Availability
      </h3>

      <div className="space-y-3.5">
        <label className="flex justify-between items-center cursor-pointer group">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={availability.inStock}
              onChange={() => handleToggle("inStock")}
              className="accent-[#6c63ff] w-4 h-4 cursor-pointer"
            />

            <span className="text-sm text-slate-300 group-hover:text-white font-inter transition-colors">
              In Stock
            </span>
          </div>

          <span className="text-emerald-400 text-xs font-medium">
            ({inStockCount})
          </span>
        </label>

        <label className="flex justify-between items-center cursor-pointer group">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={availability.outOfStock}
              onChange={() => handleToggle("outOfStock")}
              className="accent-[#6c63ff] w-4 h-4 cursor-pointer"
            />

            <span className="text-sm text-slate-300 group-hover:text-white font-inter transition-colors">
              Out Of Stock
            </span>
          </div>

          <span className="text-rose-400 text-xs font-medium">
            ({outOfStockCount})
          </span>
        </label>
      </div>
    </div>
  );
};

export default AvailabilityFilter;
