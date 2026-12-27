import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiShield, FiHelpCircle, FiCreditCard } from "react-icons/fi";
import { BsBank2, BsCashCoin } from "react-icons/bs";
import { getCardBrand } from "../../data/paymentMethods.js";
import { useStoreSettings } from "../../context/useStoreSettings.js";

const inputClass =
  "w-full rounded-xl border border-[#2a2a3e] bg-[#13132a] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-purple-500 transition";
const labelClass = "block text-xs text-gray-500 mb-1";

const paymentOptions = [
  {
    id: "card",
    label: "Credit / Debit Card",
    sub: "Visa, Mastercard, Amex",
    icon: (
      <div className="flex items-center gap-1">
        <div className="flex h-7 w-10 items-center justify-center rounded bg-white">
          <span className="text-[#1a1f71] font-extrabold text-xs">VISA</span>
        </div>
        <div className="flex h-7 w-10 items-center justify-center rounded bg-[#252525] text-base">🔴🟡</div>
        <div className="flex h-7 w-10 items-center justify-center rounded bg-[#2671b9]">
          <span className="text-white text-[10px] font-bold">AMEX</span>
        </div>
      </div>
    ),
  },
  {
    id: "ezcash",
    label: "eZ Cash",
    sub: "Pay securely via eZ Cash",
    icon: (
      <div className="flex h-8 w-16 items-center justify-center rounded-lg bg-[#f5a623]">
        <span className="text-white text-xs font-bold">eZ Cash</span>
      </div>
    ),
  },
  {
    id: "bank",
    label: "Bank Transfer",
    sub: "Direct bank transfer",
    icon: <BsBank2 size={24} className="text-purple-400" />,
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    sub: "Pay when you receive",
    icon: <BsCashCoin size={24} className="text-purple-400" />,
  },
];

const defaultCardDetails = {
  cardHolder: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  saveCard: true,
};

const formatCardNumber = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
};

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
};

const PaymentMethod = ({
  selected: controlledSelected,
  onSelect,
  cardDetails: controlledCardDetails,
  onCardDetailsChange,
  onBack,
  onContinue,
}) => {
  const { settings } = useStoreSettings();
  const paymentCfg = settings?.payment || {};

  const enabledMap = {
    card: paymentCfg.cardEnabled !== false,
    ezcash: paymentCfg.ezcashEnabled !== false,
    bank: paymentCfg.bankTransferEnabled !== false,
    cod: paymentCfg.codEnabled !== false,
  };

  const [internalSelected, setInternalSelected] = useState("card");
  const [internalCardDetails, setInternalCardDetails] = useState(defaultCardDetails);

  const selected = controlledSelected ?? internalSelected;
  const handleSelect = onSelect ?? setInternalSelected;
  const cardDetails = controlledCardDetails ?? internalCardDetails;
  const updateCardDetails = (patch) => {
    const next = { ...cardDetails, ...patch };
    if (onCardDetailsChange) {
      onCardDetailsChange(next);
    } else {
      setInternalCardDetails(next);
    }
  };

  const cardBrand = getCardBrand(cardDetails.cardNumber);

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-6 mb-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <FiCreditCard className="text-purple-400" size={18} />
        <h2 className="text-base font-bold text-white">Payment Method</h2>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — payment options */}
        <div className="space-y-3">
          {paymentOptions.map((opt) => {
            const isEnabled = enabledMap[opt.id];
            const isSelected = selected === opt.id && isEnabled;
            return (
              <button
                type="button"
                key={opt.id}
                disabled={!isEnabled}
                onClick={() => isEnabled && handleSelect(opt.id)}
                className={`w-full flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                  !isEnabled
                    ? "border-[#2a2a3e]/60 bg-[#13132a]/50 opacity-45 cursor-not-allowed"
                    : isSelected
                    ? "border-purple-500 bg-[#1a0a3e] cursor-pointer"
                    : "border-[#2a2a3e] bg-[#13132a] hover:border-purple-500/40 cursor-pointer"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                      isSelected ? "border-purple-500" : "border-[#3a3a5e]"
                    }`}
                  >
                    {isSelected && (
                      <div className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {opt.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {isEnabled ? opt.sub : "Currently Unavailable"}
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-3">{opt.icon}</div>
              </button>
            );
          })}
        </div>

        {/* Right — card info form (only for card) */}
        {selected === "card" && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-white mb-1">Card Information</p>

            {/* Name on Card */}
            <div>
              <label className={labelClass}>Name on Card <span className="text-red-400">*</span></label>
              <input
                type="text"
                placeholder="Sadeepa Perera"
                value={cardDetails.cardHolder}
                onChange={(e) => updateCardDetails({ cardHolder: e.target.value })}
                className={inputClass}
              />
            </div>

            {/* Card Number */}
            <div>
              <label className={labelClass}>Card Number <span className="text-red-400">*</span></label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  value={cardDetails.cardNumber}
                  onChange={(e) => updateCardDetails({ cardNumber: formatCardNumber(e.target.value) })}
                  className={`${inputClass} pr-14`}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex h-7 w-11 items-center justify-center rounded bg-white">
                  <span className="text-[#1a1f71] font-extrabold text-xs">{cardBrand}</span>
                </div>
              </div>
            </div>

            {/* Expiry + CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Expiry Date <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="MM/YY"
                  maxLength={5}
                  value={cardDetails.expiry}
                  onChange={(e) => updateCardDetails({ expiry: formatExpiry(e.target.value) })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>CVV <span className="text-red-400">*</span></label>
                <div className="relative">
                  <input
                    type="password"
                    inputMode="numeric"
                    placeholder="123"
                    maxLength={4}
                    value={cardDetails.cvv}
                    onChange={(e) => updateCardDetails({ cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                    className={`${inputClass} pr-10`}
                  />
                  <FiHelpCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </div>
            </div>

            {/* Save card */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={cardDetails.saveCard}
                onChange={(e) => updateCardDetails({ saveCard: e.target.checked })}
                className="accent-purple-600 h-4 w-4 rounded"
              />
              <span className="text-sm text-gray-300">Save card for future payments</span>
            </label>
          </div>
        )}

        {/* eZ Cash info */}
        {selected === "ezcash" && (
          <div className="flex items-center justify-center rounded-xl border border-[#2a2a3e] bg-[#13132a] p-8">
            <p className="text-sm text-gray-400 text-center">You will be redirected to eZ Cash to complete your payment securely.</p>
          </div>
        )}

        {/* Bank Transfer info */}
        {selected === "bank" && (
          <div className="rounded-xl border border-[#2a2a3e] bg-[#13132a] p-5 space-y-2">
            <p className="text-sm font-semibold text-white">Bank Transfer Details</p>
            <p className="text-xs text-gray-400">
              Bank:{" "}
              <span className="text-white">
                {paymentCfg.bankName || "Commercial Bank of Ceylon"}
              </span>
            </p>
            <p className="text-xs text-gray-400">
              Account Name:{" "}
              <span className="text-white">
                {paymentCfg.accountName || "Tech Zone Computer Solutions"}
              </span>
            </p>
            <p className="text-xs text-gray-400">
              Account No:{" "}
              <span className="text-white">
                {paymentCfg.accountNumber || "100023456789"}
              </span>
            </p>
            {paymentCfg.bankBranch && (
              <p className="text-xs text-gray-400">
                Branch: <span className="text-white">{paymentCfg.bankBranch}</span>
              </p>
            )}
          </div>
        )}

        {/* Cash on Delivery info */}
        {selected === "cod" && (
          <div className="flex items-center justify-center rounded-xl border border-[#2a2a3e] bg-[#13132a] p-8">
            <p className="text-sm text-gray-400 text-center">Pay in cash when your order is delivered to your doorstep.</p>
          </div>
        )}
      </div>

      {/* Secure Checkout Banner */}
      <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#2a2a3e] bg-[#13132a] px-5 py-4">
        <FiShield className="text-purple-400 flex-shrink-0" size={22} />
        <div>
          <p className="text-sm font-semibold text-white">Secure Checkout</p>
          <p className="text-xs text-gray-500 mt-0.5">Your payment information is encrypted and secure.</p>
        </div>
      </div>

      {/* Action Buttons (Desktop — shown inside OrderSummary on mobile/tablet) */}
      <div className="mt-6 hidden xl:flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 rounded-xl border border-[#2a2a3e] hover:border-purple-500/50 transition px-5 py-3 text-sm font-medium text-gray-300 cursor-pointer"
        >
          <FiArrowLeft size={15} />
          Back to Shipping
        </button>

        <button
          type="button"
          onClick={onContinue}
          className="group flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-8 py-3 text-sm font-semibold text-white cursor-pointer"
        >
          Continue to Review
          <FiArrowRight size={15} className="transition group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default PaymentMethod;
