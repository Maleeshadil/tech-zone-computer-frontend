import { useState } from "react";
import { FiShoppingBag, FiTag, FiHeadphones, FiCheck, FiShield, FiRefreshCcw, FiLock, FiTruck, FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import { BsShieldCheck, BsBank2, BsCashCoin } from "react-icons/bs";
import { MdOutlineVerified } from "react-icons/md";
import { useCart } from "../../context/useCart.js";
import { DEFAULT_DELIVERY_METHOD } from "../../data/deliveryMethods.js";
import { getMaskedCard, getCardBrand } from "../../data/paymentMethods.js";

const fmt = (n) => `Rs. ${n.toLocaleString()}`;

const OrderSummary = ({
  step = 1,
  items,
  subtotal: propSubtotal,
  deliveryMethod = DEFAULT_DELIVERY_METHOD,
  paymentMethod = "card",
  cardDetails = {},
  appliedCoupon = null,
  validatingCoupon = false,
  automaticDiscount = 0,
  appliedAutomaticDiscounts = [],
  onApplyCoupon,
  onRemoveCoupon,
  completedOrder = null,
  placingOrder = false,
  onBack,
  onNext,
}) => {
  const { selectedItems, subtotal: cartSubtotal } = useCart();
  const [couponOpen, setCouponOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");

  const isCompletedStep = step === 4 && completedOrder;
  const summaryItems = isCompletedStep
    ? completedOrder.items || []
    : items ?? selectedItems;
  const activeSubtotal = isCompletedStep
    ? completedOrder.subtotal
    : propSubtotal ?? cartSubtotal;
  const activeDeliveryMethod = isCompletedStep
    ? completedOrder.deliveryMethod || deliveryMethod
    : deliveryMethod;
  const activeDiscount = isCompletedStep
    ? Number(completedOrder.discount || 0)
    : Number(appliedCoupon?.discountAmount || 0);
  const activeAutoDiscount = isCompletedStep
    ? Number(completedOrder.automaticDiscount || 0)
    : Number(automaticDiscount || 0);
  const activeAutoList = isCompletedStep
    ? completedOrder.appliedAutomaticDiscounts || []
    : appliedAutomaticDiscounts || [];
  const activeCouponCode = isCompletedStep
    ? completedOrder.couponCode || ""
    : appliedCoupon?.code || "";
  const activeDeliveryFee = isCompletedStep
    ? completedOrder.deliveryFee
    : activeSubtotal > 0
    ? activeDeliveryMethod.price
    : 0;
  const activeTotal = isCompletedStep
    ? completedOrder.total
    : Math.max(
        0,
        activeSubtotal - activeAutoDiscount - activeDiscount + activeDeliveryFee,
      );
  const activePaymentMethod = isCompletedStep
    ? completedOrder.paymentMethod
    : paymentMethod;
  const activeCardBrand = isCompletedStep
    ? completedOrder.paymentSummary?.brand || "VISA"
    : getCardBrand(cardDetails.cardNumber);
  const activeMaskedCard = isCompletedStep
    ? completedOrder.paymentSummary?.maskedCard || "Credit / Debit Card"
    : getMaskedCard(cardDetails.cardNumber, "Credit / Debit Card");

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-[#1a1a2e]">
        <div className="flex items-center gap-2">
          <FiShoppingBag className="text-purple-400" size={18} />
          <h2 className="text-base font-bold text-white">Order Summary</h2>
        </div>
        <span className="text-sm text-purple-400">
          {summaryItems.length} Items
        </span>
      </div>

      {/* Items */}
      <div className="max-h-[208px] overflow-y-auto overscroll-contain cart-scrollbar px-6 py-4 space-y-4 border-b border-[#1a1a2e]">
        {summaryItems.map((item) => (
          <div
            key={item.id || item.productId}
            className="flex items-center gap-3"
          >
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-[#13132a] p-1.5">
              <img
                src={item.image}
                alt={item.name}
                className="max-h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white leading-snug line-clamp-2">
                {item.name.split(" ").slice(0, 4).join(" ")}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {item.name.split(" ").slice(4).join(" ")}
              </p>
              <p className="text-sm font-semibold text-white mt-1">
                {fmt(item.price)}
              </p>
            </div>
            <span className="text-xs text-gray-500 flex-shrink-0">
              Qty: {item.qty}
            </span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="px-6 py-4 space-y-3 border-b border-[#1a1a2e]">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Subtotal</span>
          <span className="text-white">{fmt(activeSubtotal)}</span>
        </div>

        {activeAutoDiscount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-purple-400">
              Auto Discount{" "}
              {activeAutoList.length === 1
                ? `(${activeAutoList[0].name})`
                : activeAutoList.length > 1
                  ? `(${activeAutoList.length} applied)`
                  : ""}
            </span>
            <span className="font-medium text-purple-400">
              - {fmt(activeAutoDiscount)}
            </span>
          </div>
        )}

        {activeDiscount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-emerald-400">
              Discount {activeCouponCode ? `(${activeCouponCode})` : ""}
            </span>
            <span className="font-medium text-emerald-400">
              - {fmt(activeDiscount)}
            </span>
          </div>
        )}

        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Delivery Fee</span>
          <span className="text-white">{fmt(activeDeliveryFee)}</span>
        </div>

        {/* Coupon input / applied pill — hidden on review & complete steps */}
        {step < 3 && (
          <div className="pt-1">
            {appliedCoupon ? (
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                  <FiTag size={13} />
                  <span>{appliedCoupon.code} applied</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onRemoveCoupon?.();
                    setCouponInput("");
                  }}
                  aria-label="Remove coupon"
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <FiX size={15} />
                </button>
              </div>
            ) : !couponOpen ? (
              <button
                type="button"
                onClick={() => setCouponOpen(true)}
                className="flex items-center gap-1.5 text-sm text-purple-400 hover:text-purple-300 transition cursor-pointer"
              >
                <FiTag size={14} />
                Have a coupon?
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 min-w-0 rounded-xl border border-[#2a2a3e] bg-[#13132a] px-3 py-2 text-xs text-white uppercase placeholder:normal-case placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={validatingCoupon}
                  onClick={() => onApplyCoupon?.(couponInput)}
                  className="rounded-xl bg-purple-600 hover:bg-purple-700 px-3.5 py-2 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-60"
                >
                  {validatingCoupon ? "..." : "Apply"}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="border-t border-[#1a1a2e] pt-3 flex justify-between items-center">
          <span className="font-semibold text-white">Total Amount</span>
          <span className="text-2xl font-bold text-purple-400">
            {fmt(activeTotal)}
          </span>
        </div>
      </div>

      {/* Mobile/Tablet Action Buttons — above Secure Checkout */}
      {step < 4 && (
        <div className="xl:hidden px-6 py-4 border-b border-[#1a1a2e]">
          {step === 1 && (
            <button
              type="button"
              onClick={onNext}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-6 py-3.5 text-sm font-semibold text-white cursor-pointer"
            >
              Continue to Payment
              <FiArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </button>
          )}

          {step === 2 && (
            <div className="flex flex-col-reverse gap-3">
              <button
                type="button"
                onClick={onBack}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#2a2a3e] hover:border-purple-500/50 transition px-5 py-3 text-sm font-medium text-gray-300 cursor-pointer"
              >
                <FiArrowLeft size={15} />
                Back to Shipping
              </button>

              <button
                type="button"
                onClick={onNext}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-6 py-3.5 text-sm font-semibold text-white cursor-pointer"
              >
                Continue to Review
                <FiArrowRight
                  size={15}
                  className="transition group-hover:translate-x-1"
                />
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <button
                type="button"
                onClick={onBack}
                className="flex w-full sm:flex-1 items-center justify-center gap-2 rounded-xl border border-[#2a2a3e] hover:border-purple-500/50 transition px-5 py-3 text-sm font-medium text-gray-300 cursor-pointer"
              >
                <FiArrowLeft size={15} />
                Back to Payment
              </button>

              <button
                type="button"
                disabled={placingOrder}
                onClick={onNext}
                className={`group flex w-full sm:flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 transition px-6 py-3.5 text-sm font-semibold text-white ${
                  placingOrder
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:bg-purple-700 cursor-pointer"
                }`}
              >
                <FiShoppingBag size={15} />
                {placingOrder ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Secure Checkout — hidden on step 4 */}
      {step < 4 && (
        <div className="px-6 py-4 border-b border-[#1a1a2e]">
          <div className="rounded-xl border border-[#2a2a3e] px-4 py-3 flex items-center gap-3">
            <BsShieldCheck className="text-green-400 flex-shrink-0" size={28} />
            <div>
              <p className="text-sm font-semibold text-white">
                Secure Checkout
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Your personal information is safe and secure.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* We Accept — hidden on step 3+ */}
      {step < 3 && (
        <div className="px-6 py-5">
          <p className="text-sm text-gray-400 mb-4">Accepted Payment Methods</p>
          <div className="flex items-center gap-3">
            {/* Visa */}
            <div className="flex h-9 w-14 items-center justify-center rounded-lg bg-white">
              <span className="text-[#1a1f71] font-extrabold text-lg tracking-tight">
                VISA
              </span>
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
      )}

      {/* Payment Method + Delivery Method — only on step 4 */}
      {step === 4 && (
        <>
          <div className="px-6 py-4 border-b border-[#1a1a2e] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Payment Method</span>
              <span
                className={`text-xs flex items-center gap-1 ${
                  activePaymentMethod === "cod" ||
                  activePaymentMethod === "bank"
                    ? "text-amber-400"
                    : "text-green-400"
                }`}
              >
                <FiCheck size={12} strokeWidth={3} />
                {activePaymentMethod === "cod"
                  ? "Pay on Delivery"
                  : activePaymentMethod === "bank"
                    ? "Pending Transfer"
                    : "Paid"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {activePaymentMethod === "card" && (
                  <>
                    <div className="flex h-6 w-10 items-center justify-center rounded bg-white">
                      <span className="text-[#1a1f71] font-extrabold text-[10px]">
                        {activeCardBrand}
                      </span>
                    </div>
                    <span className="text-sm text-white">
                      {activeMaskedCard}
                    </span>
                  </>
                )}
                {activePaymentMethod === "ezcash" && (
                  <>
                    <div className="flex h-6 w-14 items-center justify-center rounded bg-[#f5a623]">
                      <span className="text-white text-[10px] font-bold">
                        eZ Cash
                      </span>
                    </div>
                    <span className="text-sm text-white">eZ Cash</span>
                  </>
                )}
                {activePaymentMethod === "bank" && (
                  <>
                    <BsBank2 size={15} className="text-purple-400" />
                    <span className="text-sm text-white">Bank Transfer</span>
                  </>
                )}
                {activePaymentMethod === "cod" && (
                  <>
                    <BsCashCoin size={16} className="text-purple-400" />
                    <span className="text-sm text-white">Cash on Delivery</span>
                  </>
                )}
              </div>
              <span className="text-sm font-semibold text-white">
                {fmt(activeTotal)}
              </span>
            </div>
          </div>
          <div className="px-6 py-4 border-b border-[#1a1a2e] space-y-2">
            <span className="text-sm text-gray-400">Delivery Method</span>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiTruck className="text-purple-400" size={15} />
                <span className="text-sm text-white">
                  {activeDeliveryMethod.label} ({activeDeliveryMethod.eta})
                </span>
              </div>
              <span className="text-sm font-semibold text-white">
                {fmt(activeDeliveryFee)}
              </span>
            </div>
          </div>
        </>
      )}

      {/* Need Help */}
      <div className="px-6 py-4">
        <div className="rounded-xl border border-[#2a2a3e] px-4 py-3 flex items-start gap-3">
          <FiHeadphones
            className="text-purple-400 flex-shrink-0 mt-0.5"
            size={22}
          />
          <div>
            <p className="text-sm font-semibold text-white">Need Help?</p>
            <p className="text-xs text-gray-500 mt-0.5">
              If you have any questions, feel free to contact our support team.
            </p>
            <p className="text-xs text-purple-400 mt-2">
              support@techzone.lk &nbsp;|&nbsp; 077 123 4567
            </p>
          </div>
        </div>
      </div>

      {/* Mini features strip — only on review step */}
      {step === 3 && (
        <div className="px-6 pb-5">
          <div className="grid grid-cols-2 gap-2">
            {[
              {
                icon: <FiShield size={14} className="text-purple-400" />,
                title: "100% Genuine",
                sub: "Products",
              },
              {
                icon: (
                  <MdOutlineVerified size={14} className="text-purple-400" />
                ),
                title: "1 Year Warranty",
                sub: "On all products",
              },
              {
                icon: <FiRefreshCcw size={14} className="text-purple-400" />,
                title: "7 Day Returns",
                sub: "Hassle free returns",
              },
              {
                icon: <FiLock size={14} className="text-purple-400" />,
                title: "Secure Payments",
                sub: "100% protected",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-lg border border-[#2a2a3e] px-3 py-2"
              >
                {f.icon}
                <div>
                  <p className="text-xs font-semibold text-white leading-tight">
                    {f.title}
                  </p>
                  <p className="text-[10px] text-gray-500">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;
