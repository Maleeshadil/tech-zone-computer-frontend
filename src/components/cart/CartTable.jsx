import { useEffect, useRef } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { BsTrash } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import CartItem from "./CartItem";
import { useCart } from "../../context/useCart.js";

const CartTable = () => {
  const { cartItems, selectedItems, allSelected, toggleSelectAll, clearCart } = useCart();
  const navigate = useNavigate();
  const desktopSelectAllRef = useRef(null);
  const mobileSelectAllRef = useRef(null);

  const isIndeterminate =
    selectedItems.length > 0 && selectedItems.length < cartItems.length;

  useEffect(() => {
    if (desktopSelectAllRef.current) {
      desktopSelectAllRef.current.indeterminate = isIndeterminate;
    }
    if (mobileSelectAllRef.current) {
      mobileSelectAllRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  return (
    <div className="rounded-2xl overflow-hidden border border-[#1a1a2e] bg-[#0d0d1a]">
      {/* Header */}
      <div className="hidden lg:grid grid-cols-[auto_2.5fr_1fr_1.2fr_1fr_90px] items-center px-6 py-4 border-b border-[#1a1a2e] text-gray-400 text-sm">
        <label className="flex items-center gap-3 pr-4 cursor-pointer select-none">
          <input
            ref={desktopSelectAllRef}
            type="checkbox"
            checked={allSelected}
            onChange={toggleSelectAll}
            className="accent-purple-600 w-4 h-4 rounded cursor-pointer"
          />
          <span className="whitespace-nowrap">Select All ({cartItems.length})</span>
        </label>
        <div>Product</div>
        <div>Price</div>
        <div>Quantity</div>
        <div>Total</div>
        <div>Action</div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden px-5 py-4 border-b border-[#1a1a2e] flex items-center gap-3">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            ref={mobileSelectAllRef}
            type="checkbox"
            checked={allSelected}
            onChange={toggleSelectAll}
            className="accent-purple-600 w-4 h-4 cursor-pointer"
          />
          <span className="font-semibold">Select All ({cartItems.length})</span>
        </label>
      </div>

      {/* Items */}
      <div className="max-h-[460px] lg:max-h-[488px] overflow-y-auto overscroll-contain cart-scrollbar">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-[#1a1a2e] px-6 py-4 flex flex-col sm:flex-row justify-between gap-3">
        <button
          onClick={() => navigate("/products")}
          className="flex items-center gap-2 border border-[#2a2a3e] hover:border-purple-500 hover:bg-[#13132a] transition rounded-xl px-5 py-2.5 text-sm font-medium text-gray-300"
        >
          <FiArrowLeft size={16} />
          Continue Shopping
        </button>
        <button
          onClick={clearCart}
          className="flex items-center gap-2 border border-[#2a2a3e] hover:border-red-500 hover:bg-[#13132a] transition rounded-xl px-5 py-2.5 text-sm font-medium text-gray-300"
        >
          <BsTrash size={16} />
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default CartTable;
