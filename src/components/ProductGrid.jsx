import ProductCard from "./ProductCard";
import ProductListCard from "./ProductListCard";

const ProductGrid = ({ products, view }) => {
  if (view === "list") {
    return (
      <div className="space-y-4 px-4 sm:px-6 pb-6">
        {products.map((product) => (
          <ProductListCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6 pt-2 pb-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
