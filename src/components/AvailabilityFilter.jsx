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
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-6">
      <h3 className="font-semibold mb-4 text-[#f5f5f6] font-inter tracking-wider">
        Availability
      </h3>

      <div className="space-y-4">
        <label className="flex justify-between cursor-pointer group">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={availability.inStock}
              onChange={() => handleToggle("inStock")}
              className="accent-blue-600 w-4 h-4 cursor-pointer"
            />

            <span className="text-sm text-[#f5f5f6] group-hover:text-white font-inter transition-colors">
              In Stock
            </span>
          </div>

          <span className="text-green-500 text-xs">({inStockCount})</span>
        </label>

        <label className="flex justify-between cursor-pointer group">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={availability.outOfStock}
              onChange={() => handleToggle("outOfStock")}
              className="accent-blue-600 w-4 h-4 cursor-pointer"
            />

            <span className="text-sm text-[#f5f5f6] group-hover:text-white font-inter transition-colors">
              Out Of Stock
            </span>
          </div>

          <span className="text-red-500 text-xs">({outOfStockCount})</span>
        </label>
      </div>
    </div>
  );
};

export default AvailabilityFilter;
