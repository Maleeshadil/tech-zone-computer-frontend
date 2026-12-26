import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiCalendar,
  FiTruck,
  FiCreditCard,
  FiMapPin,
  FiSearch,
  FiShoppingBag,
  FiArrowRight,
  FiEdit3,
} from "react-icons/fi";
import api from "../utils/api.js";
import { useAuthContext } from "../context/useAuthContext.js";
import {
  formatOrderDate,
  formatEstimatedDelivery,
} from "../utils/orderDates.js";
import ThreeDotsAnimation from "../components/ThreeDotsAnimation.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const STATUS_TABS = [
  "All",
  "Order Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const STATUS_BADGE_CLASSES = {
  "Order Confirmed": "border-purple-500/40 bg-purple-500/15 text-purple-300",
  Processing: "border-blue-500/40 bg-blue-500/15 text-blue-300",
  Shipped: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  Delivered: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  Cancelled: "border-red-500/40 bg-red-500/15 text-red-300",
};

const getLocalOrders = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("myOrders") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const isWithinReviewWindow = (order) => {
  if (order?.status !== "Delivered") return false;
  const refDate = order.deliveredAt || order.updatedAt || order.orderDate;
  if (!refDate) return false;
  const diffDays =
    (Date.now() - new Date(refDate).getTime()) / (1000 * 60 * 60 * 24);
  return diffDays >= 3 && diffDays <= 7;
};

const MyOrdersPage = () => {
  const { user } = useAuthContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      const localOrders = getLocalOrders();
      try {
        setLoading(true);
        const orderNumbers = localOrders
          .map((o) => o.orderNumber)
          .filter(Boolean)
          .join(",");
        const res = await api.get("/orders/my-orders", {
          params: orderNumbers ? { orderNumbers } : {},
        });
        const remoteOrders = res.data?.data || [];

        const mergedMap = new Map();
        for (const order of [...remoteOrders, ...localOrders]) {
          if (order?.orderNumber && !mergedMap.has(order.orderNumber)) {
            mergedMap.set(order.orderNumber, order);
          }
        }
        setOrders(Array.from(mergedMap.values()));
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        setOrders(localOrders);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        activeStatus === "All" || order.status === activeStatus;
      if (!matchesStatus) return false;
      if (!query) return true;
      const inOrderNumber = (order.orderNumber || "")
        .toLowerCase()
        .includes(query);
      const inItems = (order.items || []).some((item) =>
        (item.name || "").toLowerCase().includes(query)
      );
      return inOrderNumber || inItems;
    });
  }, [orders, activeStatus, searchQuery]);

  return (
    <main className="min-h-[calc(100dvh-70px)] bg-[#050B18] text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Header + Breadcrumb */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">My Orders</h1>
            <div className="mt-2 flex items-center gap-1 text-sm text-gray-400">
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
              <span className="mx-1">›</span>
              <span className="text-gray-300">My Orders</span>
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-5 py-2.5 text-sm font-semibold text-white"
          >
            <FiShoppingBag size={16} />
            Continue Shopping
          </Link>
        </div>

        {/* Filter Bar */}
        {orders.length > 0 && (
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {STATUS_TABS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveStatus(status)}
                  className={`whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    activeStatus === status
                      ? "border-purple-500 bg-purple-600/20 text-purple-300"
                      : "border-[#1a1a2e] bg-[#0d0d1a] text-gray-400 hover:border-purple-500/40 hover:text-white"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <FiSearch
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by order # or item..."
                className="w-full rounded-xl border border-[#1a1a2e] bg-[#0d0d1a] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <ThreeDotsAnimation />
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-3xl border border-[#1a1a2e] bg-[#0d0d1a] p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-600/15 text-purple-400">
              <FiPackage size={28} />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">
              No Orders Yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              You haven&apos;t placed any orders yet. Explore our products and
              place your first order today.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-6 py-3 text-sm font-semibold text-white"
            >
              Browse Products
              <FiArrowRight size={16} />
            </Link>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-8 text-center">
            <p className="text-sm text-gray-400">
              No orders match your current filter.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredOrders.map((order) => {
              const badgeClass =
                STATUS_BADGE_CLASSES[order.status] ||
                STATUS_BADGE_CLASSES["Order Confirmed"];
              const addressText = [
                order.shippingInfo?.streetAddress,
                order.shippingInfo?.apartment,
                order.shippingInfo?.city,
                order.shippingInfo?.district,
              ]
                .filter(Boolean)
                .join(", ");

              return (
                <article
                  key={order.orderNumber}
                  className="overflow-hidden rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a]"
                >
                  {/* Order Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1a1a2e] bg-[#101022] px-5 py-4">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-gray-500">
                          Order Number
                        </p>
                        <p className="text-sm font-bold text-white">
                          {order.orderNumber}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-gray-300">
                        <FiCalendar className="text-purple-400" size={14} />
                        <span>
                          Ordered: {formatOrderDate(order.orderDate || order.createdAt)}
                        </span>
                      </div>

                      {order.estimatedDeliveryStart && (
                        <div className="flex items-center gap-1.5 text-xs text-gray-300">
                          <FiTruck className="text-purple-400" size={14} />
                          <span>
                            Est. Delivery:{" "}
                            {formatEstimatedDelivery(
                              order.estimatedDeliveryStart,
                              order.estimatedDeliveryEnd
                            )}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${badgeClass}`}
                      >
                        {order.status || "Order Confirmed"}
                      </span>
                      <span className="text-base font-bold text-purple-400">
                        {fmt(order.total)}
                      </span>
                    </div>
                  </div>

                  {/* Items + Meta */}
                  <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    {/* Items List */}
                    <div className="max-h-[240px] space-y-3 overflow-y-auto overscroll-contain cart-scrollbar pr-1">
                      {(order.items || []).map((item, idx) => {
                        const showWriteReview = isWithinReviewWindow(order);
                        return (
                          <div
                            key={`${order.orderNumber}-${item.productId || idx}`}
                            className="rounded-xl border border-[#1a1a2e] bg-[#13132a] p-3"
                          >
                            <div className="flex items-center justify-between gap-4">
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0d0d1a] p-1">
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
                                  <p className="text-xs text-gray-400">
                                    {fmt(item.price)} × {item.qty}
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 text-sm font-semibold text-white">
                                {fmt(item.price * item.qty)}
                              </span>
                            </div>

                            {showWriteReview && item.productId && (
                              <div className="mt-2.5 flex justify-end border-t border-[#232342] pt-2.5">
                                <Link
                                  to={`/reviews?type=product&orderId=${encodeURIComponent(order._id)}&productId=${encodeURIComponent(item.productId)}`}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600/20 border border-purple-500/40 px-3 py-1.5 text-xs font-semibold text-purple-300 hover:bg-purple-600 hover:text-white transition"
                                >
                                  <FiEdit3 size={12} />
                                  Write Review
                                </Link>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Shipping & Payment Summary */}
                    <div className="space-y-3 rounded-xl border border-[#1a1a2e] bg-[#13132a] p-4 text-xs text-gray-300">
                      <div className="flex items-start gap-2">
                        <FiMapPin
                          className="mt-0.5 shrink-0 text-purple-400"
                          size={14}
                        />
                        <div>
                          <p className="font-semibold text-white">
                            {order.shippingInfo?.firstName}{" "}
                            {order.shippingInfo?.lastName}
                          </p>
                          <p className="mt-0.5 text-gray-400">{addressText}</p>
                          <p className="mt-0.5 text-gray-400">
                            {order.shippingInfo?.phone} •{" "}
                            {order.shippingInfo?.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 border-t border-[#232342] pt-3">
                        <FiCreditCard
                          className="shrink-0 text-purple-400"
                          size={14}
                        />
                        <span>
                          {order.paymentSummary?.label || "Payment"}
                          {order.paymentSummary?.maskedCard
                            ? ` (${order.paymentSummary.maskedCard})`
                            : ""}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#232342] pt-3 text-xs">
                        <span className="text-gray-400">
                          {order.deliveryMethod?.label || "Standard Delivery"}
                        </span>
                        <span className="font-semibold text-white">
                          {fmt(order.deliveryFee)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default MyOrdersPage;
