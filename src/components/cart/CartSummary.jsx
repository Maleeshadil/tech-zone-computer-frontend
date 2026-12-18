import { FiShoppingCart, FiChevronUp, FiArrowRight } from "react-icons/fi";
import { FiTag } from "react-icons/fi";
import { useCart } from "../../context/useCart.js";
import { useNavigate } from "react-router-dom";
import PaymentMethods from "../../components/cart/PaymentMethods.jsx"

const CartSummary = () => {
  const { selectedItems, subtotal, deliveryFee, total } = useCart();
  const discount = 0;
  const navigate = useNavigate();

  const fmt = (n) => `Rs. ${n.toLocaleString()}`;

  return (
    <div className="sticky top-24 rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[#1a1a2e]">
        <FiShoppingCart className="text-purple-400" size={20} />
        <h2 className="text-lg font-bold text-white">Cart Summary</h2>
      </div>

      {/* Rows */}
      <div className="px-6 py-5 space-y-4 border-b border-[#1a1a2e]">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Subtotal ({selectedItems.length} items)</span>
          <span className="text-white">{fmt(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Discount</span>
          <span className="text-white">- Rs. {discount}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Delivery Fee</span>
          <span className="text-white">{fmt(deliveryFee)}</span>
        </div>

        <div className="border-t border-[#1a1a2e] pt-4 flex justify-between items-start">
          <div>
            <p className="font-semibold text-white">Total Amount</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-purple-400">{fmt(total)}</p>
            <p className="text-xs text-gray-500 mt-0.5">(Including VAT)</p>
          </div>
        </div>
      </div>

      {/* Coupon */}
      <div className="px-6 py-5 border-b border-[#1a1a2e]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <FiTag className="text-gray-400" size={16} />
            <span className="text-sm text-gray-300">Have a coupon code?</span>
          </div>
          <FiChevronUp className="text-gray-400" size={16} />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter coupon code"
            className="flex-1 rounded-xl border border-[#2a2a3e] bg-[#13132a] px-4 py-2.5 text-sm text-white outline-none placeholder:text-gray-600 focus:border-purple-500"
          />
          <button className="rounded-xl bg-purple-600 hover:bg-purple-700 transition px-5 py-2.5 text-sm font-semibold text-white">
            Apply
          </button>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="px-6 py-5 border-b border-[#1a1a2e]">
        <button
          disabled={selectedItems.length === 0}
          onClick={() => navigate("/checkout")}
          className={`group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-white transition ${
            selectedItems.length === 0
              ? "bg-purple-600/40 cursor-not-allowed opacity-60"
              : "bg-purple-600 hover:bg-purple-700 cursor-pointer"
          }`}
        >
          Proceed to Checkout
          <FiArrowRight size={17} className="transition group-hover:translate-x-1" />
        </button>
      </div>

      {/* We Accept */}
      <div className="px-6 py-5">
        <p className="text-sm text-gray-400 mb-4">Accepted Payment Methods</p>
        <div className="flex items-center gap-3">
          {/* Visa */}
          <div className="flex h-9 w-14 items-center justify-center rounded-lg bg-white">
            <span className="text-[#1a1f71] font-extrabold text-lg tracking-tight">VISA</span>
          </div>
          {/* Mastercard */}
          <div className="flex h-9 w-14 items-center justify-center rounded-lg bg-[#252525]">
            <span className="text-2xl">🔴🟡</span>
          </div>
          {/* Amex */}
          <div className="flex h-9 w-14 items-center justify-center rounded-lg bg-[#2671b9]">
            <span className="text-white text-xs font-bold">AMEX</span>
          </div>
          {/* eZ Cash */}
          <div className="flex h-9 w-14 items-center justify-center rounded-lg bg-[#f5a623]">
            <span className="text-white text-xs font-bold">eZ Cash</span>
          </div>
        </div>
        <p className="mt-5 text-xs leading-6 text-gray-500">
        We accept all major debit cards, credit cards and secure online
        payments.
      </p>
      </div>
    </div>
  );
};

export default CartSummary;
