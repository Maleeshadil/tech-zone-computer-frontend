import CategoryFilter from "./CategoryFilter"
import PriceFilter from "./PriceFilter"
import BrandFilter from "./BrandFilter"
import AvailabilityFilter from "./AvailabilityFilter"

const ProductSidebar = () => {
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
      <CategoryFilter />
      <PriceFilter />
      <BrandFilter />
      <AvailabilityFilter />
    </aside>
  );
}

export default ProductSidebar