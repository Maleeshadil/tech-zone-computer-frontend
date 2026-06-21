const brands = [
  {
    name: "ASUS",
    count: 8,
  },
  {
    name: "MSI",
    count: 7,
  },
  {
    name: "Gigabyte",
    count: 6,
  },
  {
    name: "Intel",
    count: 5,
  },
  {
    name: "AMD",
    count: 4,
  },
];

import React from "react";

const BrandFilter = () => {
  return (
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-5">
      <h3 className="font-semibold mb-4 text-[#f5f5f6] font-inter tracking-wider">Brand</h3>

      <div className="space-y-3">
        {brands.map((brand) => (
          <label
            key={brand.name}
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <input type="checkbox" className="w-4 h-4 accent-blue-600" />

              <span className="text-[#f5f5f6] font-inter text-sm">{brand.name}</span>
            </div>

            <span className="text-slate-400">({brand.count})</span>
          </label>
        ))}
      </div>

      <button className="mt-4 text-blue-500 text-sm">View More</button>
    </div>
  );
};

export default BrandFilter;
