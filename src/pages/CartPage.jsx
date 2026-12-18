import { useMemo } from "react";

import CartTable from "../components/cart/CartTable";
import CartSummary from "../components/cart/CartSummary";
import CartFeatures from "../components/cart/CartFeatures";
import RecommendedProducts from "../components/cart/RecommendedProducts";
import EmptyCart from "../components/cart/EmptyCart";

import { useCart } from "../context/useCart.js";

const CartPage = () => {
  const { cartItems } = useCart();

  const hasItems = useMemo(() => cartItems.length > 0, [cartItems]);

  return (
    <main
      className={`bg-[#050B18] text-white ${
        hasItems ? "min-h-screen" : "min-h-[calc(100dvh-70px)] flex flex-col justify-center"
      }`}
    >
      <div
        className={`mx-auto w-full max-w-[1550px] px-4 sm:px-6 lg:px-8 xl:px-10 ${
          hasItems ? "py-6" : "py-4"
        }`}
      >
        {/* Breadcrumb + Title */}
        <div className={hasItems ? "mb-8" : "mb-4"}>
          <h1 className="text-3xl font-bold md:text-4xl">Your Cart</h1>
          <div className="mt-2 flex items-center gap-1 text-sm text-gray-400">
            <span>Home</span>
            <span className="mx-1">›</span>
            <span className="text-gray-300">Cart</span>
          </div>
        </div>

        {!hasItems ? (
          <EmptyCart />
        ) : (
          <>
            {/* Main Layout */}
            <div className="grid gap-8 xl:grid-cols-[minmax(0,2.25fr)_380px]">
              {/* Left */}
              <div className="min-w-0">
                <CartTable />
                <CartFeatures />
              </div>

              {/* Right */}
              <div className="min-w-0">
                <CartSummary />
              </div>
            </div>

            {/* Recommendations */}
            <RecommendedProducts />

          </>
        )}
      </div>
    </main>
  );
};

export default CartPage;
