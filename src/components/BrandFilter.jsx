import { useState } from "react";
import { AiOutlineDown, AiOutlineUp } from "react-icons/ai";

const brandList = [
  "ASUS",
  "MSI",
  "Dell",
  "HP",
  "Lenovo",
  "Samsung",
  "Acer",
  "Apple",
  "Sony",
  "Nvidia",
  "AMD",
  "Others",
];

const BrandFilter = ({ selectedBrands, setSelectedBrands, filterCounts }) => {
  const [showAll, setShowAll] = useState(false);

  const handleBrandChange = (brandName) => {
    if (selectedBrands.includes(brandName)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brandName));
    } else {
      setSelectedBrands([...selectedBrands, brandName]);
    }
  };

  // Get brands with actual counts from database, fallback to 0
  const brandsWithCounts = brandList.map((brandName) => {
    // Match case-insensitively just in case
    const matchKey = Object.keys(filterCounts?.brands || {}).find(
      (key) => key.toLowerCase() === brandName.toLowerCase()
    );
    const count = matchKey ? filterCounts.brands[matchKey] : 0;

    return {
      name: brandName,
      count,
    };
  });

  // Always show first 5 brands by default
  const visibleBrands = showAll
    ? brandsWithCounts
    : brandsWithCounts.slice(0, 5);

  return (
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-5">
      <h3 className="font-semibold mb-4 text-[#f5f5f6] font-inter tracking-wider">
        Brand
      </h3>

      <div
        className={`space-y-3 ${
          showAll
            ? "max-h-48 overflow-y-auto overscroll-contain dark-scrollbar pr-1"
            : ""
        }`}
      >
        {visibleBrands.map((brand) => {
          const isChecked = selectedBrands.includes(brand.name);

          return (
            <label
              key={brand.name}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleBrandChange(brand.name)}
                  className="w-4 h-4 accent-blue-600 cursor-pointer rounded border-slate-700 bg-slate-800"
                />

                <span className="text-[#f5f5f6] group-hover:text-white font-inter text-sm transition-colors">
                  {brand.name}
                </span>
              </div>

              <span className="text-slate-400 text-xs">({brand.count})</span>
            </label>
          );
        })}
      </div>

      {brandsWithCounts.length > 5 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 text-blue-500 hover:text-blue-400 text-sm font-medium flex items-center gap-2 transition-colors w-full justify-center py-2 border border-slate-800 rounded-lg hover:bg-slate-800"
        >
          {showAll ? (
            <>
              View Less <AiOutlineUp size={12} />
            </>
          ) : (
            <>
              View More ({brandsWithCounts.length - 5}) <AiOutlineDown size={12} />
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default BrandFilter;
