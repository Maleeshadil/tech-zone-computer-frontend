import { Link } from "react-router-dom";
import { FiCheck, FiShoppingBag, FiArrowRight, FiFileText, FiCalendar, FiClock, FiTruck, FiHome } from "react-icons/fi";
import { BsBoxSeam } from "react-icons/bs";
import CheckoutFeatures from "./CheckoutFeatures";
import {
  formatOrderDate,
  formatEstimatedDelivery,
  getEstimatedDeliveryDates,
} from "../../utils/orderDates.js";

const nextSteps = [
  { icon: <FiFileText size={28} className="text-purple-400" />, label: "Order Confirmed", sub: "We've received your order" },
  { icon: <BsBoxSeam size={28} className="text-purple-400" />, label: "Processing", sub: "We are preparing your items" },
  { icon: <FiTruck size={28} className="text-purple-400" />, label: "Shipped", sub: "Your order is on the way" },
  { icon: <FiHome size={28} className="text-purple-400" />, label: "Delivered", sub: "Your order will be delivered to you" },
];

const OrderComplete = ({ order }) => {
  const now = new Date();
  const fallbackDates = getEstimatedDeliveryDates(
    now,
    order?.deliveryMethod?.id || "standard",
  );

  const orderNumber = order?.orderNumber || "TZ-2026-000001";
  const customerEmail = order?.shippingInfo?.email || "your email";
  const orderDateText = formatOrderDate(order?.orderDate || now);
  const estimatedDeliveryText = formatEstimatedDelivery(
    order?.estimatedDeliveryStart || fallbackDates.start,
    order?.estimatedDeliveryEnd || fallbackDates.end,
  );

  return (
    <>
      <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] overflow-hidden mb-5">
        {/* Success Hero */}
        <div className="flex flex-col items-center text-center px-6 pt-12 pb-8 border-b border-[#1a1a2e]">
          {/* Animated check circle with glow dots */}
          <div className="relative flex items-center justify-center mb-6">
            {/* Decorative dots */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const r = 80;
              const x = Math.cos(angle) * r;
              const y = Math.sin(angle) * r;
              const colors = ["bg-purple-500", "bg-blue-400", "bg-pink-400", "bg-purple-300"];
              const sizes = ["w-1.5 h-1.5", "w-1 h-1", "w-2 h-2", "w-1 h-1"];
              return (
                <div
                  key={i}
                  className={`absolute rounded-full ${colors[i % colors.length]} ${sizes[i % sizes.length]} opacity-70`}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                />
              );
            })}
            {/* Check circle */}
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-purple-600 shadow-[0_0_40px_rgba(124,58,237,0.6)]">
              <FiCheck size={36} strokeWidth={3} className="text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white">Thank You!</h2>
          <p className="mt-3 text-sm text-gray-400 leading-6">
            Your order has been placed successfully.<br />
            We have sent a confirmation email to{" "}
            <span className="text-purple-400">{customerEmail}</span>
          </p>
        </div>

        {/* Order Info Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1a1a2e] border-b border-[#1a1a2e]">
          <div className="flex items-center gap-3 px-6 py-5">
            <FiFileText className="text-purple-400 flex-shrink-0" size={20} />
            <div>
              <p className="text-xs text-gray-500">Order Number</p>
              <p className="text-sm font-bold text-white mt-0.5">{orderNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-5">
            <FiCalendar className="text-purple-400 flex-shrink-0" size={20} />
            <div>
              <p className="text-xs text-gray-500">Order Date</p>
              <p className="text-sm font-bold text-white mt-0.5">{orderDateText}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-5">
            <FiClock className="text-purple-400 flex-shrink-0" size={20} />
            <div>
              <p className="text-xs text-gray-500">Estimated Delivery</p>
              <p className="text-sm font-bold text-white mt-0.5">{estimatedDeliveryText}</p>
            </div>
          </div>
        </div>

        {/* What happens next */}
        <div className="px-6 py-8 border-b border-[#1a1a2e]">
          <p className="text-center text-sm font-semibold text-white mb-8">What happens next?</p>

          <div className="flex items-start justify-between gap-2">
            {nextSteps.map((s, i) => (
              <div key={i} className="flex flex-col items-center flex-1 relative">
                {/* Connector line */}
                {i < nextSteps.length - 1 && (
                  <div className="absolute top-7 left-1/2 w-full border-t border-dashed border-purple-500/40" />
                )}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-500/30 bg-[#13132a]">
                  {s.icon}
                </div>
                <p className="mt-3 text-xs font-semibold text-white text-center">{s.label}</p>
                <p className="mt-1 text-[10px] text-gray-500 text-center leading-4">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6 py-6">
          <Link
            to="/products"
            className="flex items-center gap-2 rounded-xl border border-[#2a2a3e] hover:border-purple-500/50 transition px-6 py-3 text-sm font-medium text-gray-300 w-full sm:w-auto justify-center"
          >
            <FiShoppingBag size={16} />
            Continue Shopping
          </Link>
          <Link
            to="/my-orders"
            className="group flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-6 py-3 text-sm font-semibold text-white w-full sm:w-auto justify-center"
          >
            View My Orders
            <FiArrowRight size={15} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Features strip */}
      <CheckoutFeatures />
    </>
  );
};

export default OrderComplete;
