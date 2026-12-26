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

  const brandsWithCounts = brandList.map((brandName) => {
    const matchKey = Object.keys(filterCounts?.brands || {}).find(
      (key) => key.toLowerCase() === brandName.toLowerCase(),
    );
    const count = matchKey ? filterCounts.brands[matchKey] : 0;

    return {
      name: brandName,
      count,
    };
  });

  const visibleBrands = showAll
    ? brandsWithCounts
    : brandsWithCounts.slice(0, 5);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 mb-5 shadow-lg">
      <h3 className="text-base font-semibold mb-4 text-white font-inter tracking-wide">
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
                  className="w-4 h-4 accent-[#6c63ff] cursor-pointer rounded border-white/20 bg-[#080f20]"
                />

                <span
                  className={`font-inter text-sm transition-colors ${
                    isChecked
                      ? "text-white font-semibold"
                      : "text-slate-300 group-hover:text-white"
                  }`}
                >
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
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-white/10 bg-[#080f20] text-indigo-400 hover:text-indigo-300 hover:border-[#6c63ff]/40 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
        >
          {showAll ? (
            <>
              View Less <AiOutlineUp size={12} />
            </>
          ) : (
            <>
              View More ({brandsWithCounts.length - 5}){" "}
              <AiOutlineDown size={12} />
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default BrandFilter;
