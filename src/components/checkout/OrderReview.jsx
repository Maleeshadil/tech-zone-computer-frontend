import { FiMapPin, FiCreditCard, FiShoppingCart, FiTruck, FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import { BsBank2, BsCashCoin } from "react-icons/bs";
import { useCart } from "../../context/useCart.js";
import { DEFAULT_DELIVERY_METHOD } from "../../data/deliveryMethods.js";
import { getMaskedCard, getCardBrand } from "../../data/paymentMethods.js";

const fmt = (n) => `Rs. ${n.toLocaleString()}`;

const OrderReview = ({
  onBack,
  onPlaceOrder,
  onEditShipping,
  onEditPayment,
  items,
  subtotal: propSubtotal,
  shippingInfo = {},
  deliveryMethod = DEFAULT_DELIVERY_METHOD,
  paymentMethod = "card",
  cardDetails = {},
  placingOrder = false,
}) => {
  const { selectedItems, subtotal: cartSubtotal } = useCart();
  const activeItems = items ?? selectedItems;
  const subtotal = propSubtotal ?? cartSubtotal;
  const activeDeliveryFee = subtotal > 0 ? deliveryMethod.price : 0;

  const fullName =
    `${shippingInfo.firstName || ""} ${shippingInfo.lastName || ""}`.trim() ||
    "Not provided";
  const addressLine = [shippingInfo.streetAddress, shippingInfo.apartment]
    .filter(Boolean)
    .join(", ");
  const cityLine = [shippingInfo.city, shippingInfo.district, shippingInfo.postalCode]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-6 mb-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <FiShoppingCart className="text-purple-400" size={18} />
        <h2 className="text-base font-bold text-white">Review Your Order</h2>
      </div>
      <p className="text-xs text-gray-500 mb-6 ml-7">Please review your order details before placing your order.</p>

      {/* Shipping + Payment Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Shipping Info */}
        <div className="rounded-xl border border-[#2a2a3e] bg-[#13132a] p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FiMapPin className="text-purple-400" size={15} />
              <span className="text-sm font-semibold text-white">Shipping Information</span>
            </div>
            <button
              type="button"
              onClick={onEditShipping}
              className="text-xs text-purple-400 hover:text-purple-300 transition cursor-pointer"
            >
              Edit
            </button>
          </div>
          <div className="space-y-1 text-xs text-gray-400">
            <p className="text-white font-medium">{fullName}</p>
            <p>{addressLine || "Not provided"}</p>
            <p>{cityLine || "Not provided"}</p>
            <p>Sri Lanka</p>
            <p>{shippingInfo.phone || "Not provided"}</p>
            <p>{shippingInfo.email || "Not provided"}</p>
          </div>
        </div>

        {/* Payment Info */}
        <div className="rounded-xl border border-[#2a2a3e] bg-[#13132a] p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FiCreditCard className="text-purple-400" size={15} />
              <span className="text-sm font-semibold text-white">Payment Information</span>
            </div>
            <button
              type="button"
              onClick={onEditPayment ?? onBack}
              className="text-xs text-purple-400 hover:text-purple-300 transition cursor-pointer"
            >
              Edit
            </button>
          </div>

          {paymentMethod === "card" && (
            <div className="space-y-2 text-xs text-gray-400">
              <p className="text-gray-500">Credit / Debit Card</p>
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-10 items-center justify-center rounded bg-white">
                  <span className="text-[#1a1f71] font-extrabold text-[10px]">
                    {getCardBrand(cardDetails.cardNumber)}
                  </span>
                </div>
                <span className="text-white font-medium">
                  {getMaskedCard(cardDetails.cardNumber)}
                </span>
              </div>
              <div className="pt-1">
                <p className="text-gray-500">Card Holder</p>
                <p className="text-white">
                  {cardDetails.cardHolder?.trim() || "Not provided"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Expiry Date</p>
                <p className="text-white">
                  {cardDetails.expiry?.trim() || "Not provided"}
                </p>
              </div>
            </div>
          )}

          {paymentMethod === "ezcash" && (
            <div className="space-y-2.5 text-xs text-gray-400">
              <p className="text-gray-500">Payment Method</p>
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-14 items-center justify-center rounded-md bg-[#f5a623]">
                  <span className="text-white text-[10px] font-bold">eZ Cash</span>
                </div>
                <span className="text-white font-medium">eZ Cash</span>
              </div>
              <p className="text-gray-400 leading-relaxed pt-1">
                You will be redirected to eZ Cash to complete your payment securely.
              </p>
            </div>
          )}

          {paymentMethod === "bank" && (
            <div className="space-y-1.5 text-xs text-gray-400">
              <div className="flex items-center gap-2 pb-1">
                <BsBank2 size={16} className="text-purple-400" />
                <span className="text-white font-medium">Bank Transfer</span>
              </div>
              <p>Bank: <span className="text-white">Commercial Bank of Ceylon</span></p>
              <p>Account Name: <span className="text-white">Tech Zone Pvt Ltd</span></p>
              <p>Account No: <span className="text-white">1234567890</span></p>
              <p>Branch: <span className="text-white">Colombo 03</span></p>
            </div>
          )}

          {paymentMethod === "cod" && (
            <div className="space-y-2.5 text-xs text-gray-400">
              <p className="text-gray-500">Payment Method</p>
              <div className="flex items-center gap-2">
                <BsCashCoin size={18} className="text-purple-400" />
                <span className="text-white font-medium">Cash on Delivery</span>
              </div>
              <p className="text-gray-400 leading-relaxed pt-1">
                Pay in cash when your order is delivered to your doorstep.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Order Items */}
      <div className="rounded-xl border border-[#2a2a3e] bg-[#13132a] overflow-hidden mb-4">
        {/* Table Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#2a2a3e]">
          <div className="flex items-center gap-2">
            <FiShoppingBag className="text-purple-400" size={15} />
            <span className="text-sm font-semibold text-white">Order Items</span>
          </div>
          <span className="text-xs text-purple-400">{activeItems.length} Items</span>
        </div>

        {/* Column Labels (Desktop) */}
        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] px-5 py-2 border-b border-[#2a2a3e] text-xs text-gray-500">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span className="text-right">Total</span>
        </div>

        {/* Items */}
        <div className="max-h-[252px] md:max-h-[184px] overflow-y-auto overscroll-contain cart-scrollbar">
          {activeItems.map((item) => (
            <div
              key={item.id}
              className="border-b border-[#2a2a3e] last:border-0"
            >
              {/* Desktop Row */}
              <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] items-center gap-3 px-5 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#0d0d1a] p-1">
                    <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white leading-snug truncate">
                      {item.name.split(" ").slice(0, 3).join(" ")}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">
                      {item.name.split(" ").slice(3).join(" ")}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-gray-300">{fmt(item.price)}</span>
                <span className="text-sm text-gray-300">{item.qty}</span>
                <span className="text-sm font-semibold text-white text-right">{fmt(item.price * item.qty)}</span>
              </div>

              {/* Mobile Row */}
              <div className="md:hidden p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-[#0d0d1a] p-1.5">
                    <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-white leading-snug line-clamp-2">
                      {item.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs border-t border-[#2a2a3e]/60 pt-2.5">
                  <span className="text-gray-400">
                    Price: <span className="text-gray-200 font-medium">{fmt(item.price)}</span>
                  </span>
                  <span className="text-gray-400">
                    Qty: <span className="text-gray-200 font-medium">{item.qty}</span>
                  </span>
                  <span className="text-purple-400 font-semibold">
                    {fmt(item.price * item.qty)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Method Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#2a2a3e] bg-[#13132a] px-4 sm:px-5 py-3.5 mb-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <FiTruck className="text-purple-400 flex-shrink-0" size={16} />
          <span className="text-sm font-semibold text-white">Delivery Method</span>
          <span className="text-xs sm:text-sm text-gray-400">
            {deliveryMethod.label} ({deliveryMethod.eta})
          </span>
        </div>
        <span className="text-sm font-semibold text-white">{fmt(activeDeliveryFee)}</span>
      </div>

      {/* Action Buttons (Desktop — shown inside OrderSummary on mobile/tablet) */}
      <div className="hidden xl:flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#2a2a3e] hover:border-purple-500/50 transition px-5 py-3 text-sm font-medium text-gray-300 cursor-pointer"
        >
          <FiArrowLeft size={15} />
          Back to Payment
        </button>

        <button
          type="button"
          disabled={placingOrder}
          onClick={onPlaceOrder}
          className={`group flex items-center justify-center gap-2 rounded-xl bg-purple-600 transition px-8 py-3 text-sm font-semibold text-white ${
            placingOrder ? "opacity-60 cursor-not-allowed" : "hover:bg-purple-700 cursor-pointer"
          }`}
        >
          <FiShoppingBag size={15} />
          {placingOrder ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default OrderReview;
