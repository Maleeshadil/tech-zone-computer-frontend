import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import BrandFilter from "./BrandFilter";
import AvailabilityFilter from "./AvailabilityFilter";

const ProductSidebar = ({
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
  return (
    <aside
      className="
      hidden
      lg:block
      w-[280px]
      shrink-0
      sticky
      top-4
      h-fit
    "
    >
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
    </aside>
  );
};

export default ProductSidebar;