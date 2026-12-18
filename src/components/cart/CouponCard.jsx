import { FiTag } from "react-icons/fi";

const CouponCard = () => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <FiTag className="text-purple-400" size={18} />

        <h3 className="font-semibold text-white">Have a Coupon?</h3>
      </div>

      <p className="text-sm text-gray-400 mb-5">
        Enter your coupon code to receive discounts.
      </p>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Enter coupon code"
          className="w-full rounded-xl border border-[#173154] bg-[#0D1A33] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500"
        />

        <button className="w-full rounded-xl border border-purple-600 py-3 font-semibold text-purple-400 transition hover:bg-purple-600 hover:text-white">
          Apply Coupon
        </button>
      </div>
    </div>
  );
};

export default CouponCard;
