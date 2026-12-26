import React from "react";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import BrandFilter from "./BrandFilter";
import AvailabilityFilter from "./AvailabilityFilter";
import { AiOutlineClose } from "react-icons/ai";

const MobileFilterDrawer = ({
  open,
  setOpen,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedBrands,
  setSelectedBrands,
  availability,
  setAvailability,
  filterCounts,
  maxPrice,
  onClearAll,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <div
        className="
        relative
        z-10
        h-full
        w-[300px]
        max-w-[85vw]
        bg-[#080f20]
        p-5
        overflow-y-auto
        dark-scrollbar
        border-l border-white/10
        flex flex-col gap-4
      "
      >
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold text-white">Filters</h2>
          <button
            onClick={() => setOpen(false)}
            className="text-white hover:text-gray-400"
          >
            <AiOutlineClose size={24} />
          </button>
        </div>

        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          filterCounts={filterCounts}
        />
        <PriceFilter
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          maxPrice={maxPrice}
          onClearAll={onClearAll}
        />
        <BrandFilter
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          filterCounts={filterCounts}
        />
        <AvailabilityFilter
          availability={availability}
          setAvailability={setAvailability}
          filterCounts={filterCounts}
        />
      </div>
    </div>
  );
};

export default MobileFilterDrawer;
