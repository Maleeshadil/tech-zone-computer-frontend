import { useState, useEffect } from "react";
import {
  FiX,
  FiUser,
  FiMapPin,
  FiCreditCard,
  FiTruck,
  FiCalendar,
  FiPackage,
  FiCheck,
} from "react-icons/fi";
import {
  formatOrderDate,
  formatEstimatedDelivery,
} from "../../utils/orderDates.js";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const ORDER_STATUSES = [
  "Order Confirmed",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const OrderDetailsModal = ({ order, onClose, onUpdateStatus, updatingStatus }) => {
  const [draftStatus, setDraftStatus] = useState({
    orderId: order?._id,
    value: order?.status || "Order Confirmed",
  });

  const statusValue =
    draftStatus.orderId === order?._id
      ? draftStatus.value
      : order?.status || "Order Confirmed";

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!order) return null;

  const fullName = `${order.shippingInfo?.firstName || ""} ${order.shippingInfo?.lastName || ""}`.trim();
  const addressParts = [
    order.shippingInfo?.streetAddress,
    order.shippingInfo?.apartment,
    order.shippingInfo?.city,
    order.shippingInfo?.district,
    order.shippingInfo?.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Order details for ${order.orderNumber}`}
        className="w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-6 py-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-white">
                Order #{order.orderNumber}
              </h2>
              <span className="rounded-full border border-purple-500/40 bg-purple-500/15 px-2.5 py-0.5 text-xs font-semibold text-purple-300">
                {order.status}
              </span>
            </div>
            <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
              <FiCalendar size={12} className="text-purple-400" />
              Placed on {formatOrderDate(order.orderDate || order.createdAt)}
              {order.estimatedDeliveryStart && (
                <>
                  <span>&bull;</span>
                  <span>
                    Est. Delivery:{" "}
                    {formatEstimatedDelivery(
                      order.estimatedDeliveryStart,
                      order.estimatedDeliveryEnd,
                    )}
                  </span>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain dark-scrollbar p-6 space-y-5">
          {/* Status Update Control */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0f172e] p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Update Order Status
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Change the fulfillment status for this customer order
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={statusValue}
                onChange={(e) =>
                  setDraftStatus({ orderId: order?._id, value: e.target.value })
                }
                className="rounded-xl border border-white/15 bg-[#080f20] px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
              >
                {ORDER_STATUSES.map((st) => (
                  <option key={st} value={st} className="bg-[#080f20]">
                    {st}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={updatingStatus || statusValue === order.status}
                onClick={() => onUpdateStatus(order._id, statusValue)}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  updatingStatus || statusValue === order.status
                    ? "bg-purple-600/40 text-white/60 cursor-not-allowed"
                    : "bg-[#5b47fb] hover:bg-[#4c38ec] text-white cursor-pointer"
                }`}
              >
                <FiCheck size={15} />
                {updatingStatus ? "Saving..." : "Save"}
              </button>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-[#0f172e] p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <FiUser className="text-purple-400" size={15} />
                Customer &amp; Shipping
              </div>
              <div className="text-xs text-slate-300 space-y-1">
                <p className="font-semibold text-white text-sm">{fullName}</p>
                <p>{order.shippingInfo?.email}</p>
                <p>{order.shippingInfo?.phone}</p>
                <p className="flex items-start gap-1.5 pt-1 text-slate-400">
                  <FiMapPin className="shrink-0 mt-0.5 text-purple-400" size={13} />
                  <span>{addressParts}</span>
                </p>
                {order.shippingInfo?.notes && (
                  <p className="pt-1 text-amber-300/90">
                    Note: {order.shippingInfo.notes}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0f172e] p-4 space-y-3">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white mb-1.5">
                  <FiCreditCard className="text-purple-400" size={15} />
                  Payment Information
                </div>
                <p className="text-xs text-slate-300">
                  Method:{" "}
                  <span className="font-semibold text-white">
                    {order.paymentSummary?.label || order.paymentMethod}
                  </span>
                </p>
                {order.paymentSummary?.maskedCard && (
                  <p className="text-xs text-slate-400 mt-0.5">
                    Card: {order.paymentSummary.brand} {order.paymentSummary.maskedCard}
                  </p>
                )}
                {order.paymentSummary?.cardHolder && (
                  <p className="text-xs text-slate-400 mt-0.5">
                    Holder: {order.paymentSummary.cardHolder}
                  </p>
                )}
              </div>

              <div className="border-t border-white/10 pt-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-white mb-1">
                  <FiTruck className="text-purple-400" size={15} />
                  Delivery Method
                </div>
                <p className="text-xs text-slate-300">
                  {order.deliveryMethod?.label} ({order.deliveryMethod?.eta})
                </p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="rounded-xl border border-white/10 bg-[#0f172e] overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <FiPackage className="text-purple-400" size={15} />
                Ordered Items ({(order.items || []).length})
              </div>
            </div>
            <div className="max-h-[220px] overflow-y-auto overscroll-contain dark-scrollbar divide-y divide-white/5">
              {(order.items || []).map((item, idx) => (
                <div
                  key={`${item.productId || idx}-${idx}`}
                  className="flex items-center justify-between gap-4 px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#080f20] border border-white/10 p-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {fmt(item.price)} &times; {item.qty}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-white">
                    {fmt(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="rounded-xl border border-white/10 bg-[#0f172e] p-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span className="text-white">{fmt(order.subtotal)}</span>
            </div>
            {Number(order.discount || 0) > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>
                  Discount {order.couponCode ? `(${order.couponCode})` : ""}
                </span>
                <span>- {fmt(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>Delivery Fee</span>
              <span className="text-white">{fmt(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-bold">
              <span className="text-white">Total Amount</span>
              <span className="text-purple-400">{fmt(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
