import { useState } from "react";
import { FiTruck, FiArrowRight } from "react-icons/fi";
import {
  DELIVERY_METHODS,
  DEFAULT_DELIVERY_METHOD,
} from "../../data/deliveryMethods.js";
import { useStoreSettings } from "../../context/useStoreSettings.js";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const DeliveryMethod = ({ selected, onSelect, onContinue, subtotal = 0 }) => {
  const { settings } = useStoreSettings();
  const shipping = settings?.shipping || {};

  const [internalSelected, setInternalSelected] = useState(
    DEFAULT_DELIVERY_METHOD.id,
  );
  const currentSelected = selected ?? internalSelected;
  const handleSelect = onSelect ?? setInternalSelected;

  const isFreeStandard =
    Boolean(shipping.freeShippingEnabled) &&
    Number(subtotal) >= Number(shipping.freeShippingThreshold || 0);

  const methods = DELIVERY_METHODS.map((m) => {
    if (m.id === "express") {
      return {
        ...m,
        label: shipping.expressLabel || m.label,
        sub: shipping.expressEta || m.sub,
        price: Number(shipping.expressFee ?? m.price),
        enabled: shipping.expressEnabled !== false,
      };
    }
    return {
      ...m,
      label: shipping.standardLabel || m.label,
      sub: shipping.standardEta || m.sub,
      price: isFreeStandard ? 0 : Number(shipping.standardFee ?? m.price),
      enabled: shipping.standardEnabled !== false,
    };
  });

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-6 mb-5">
      <div className="flex items-center gap-2 mb-5">
        <FiTruck className="text-purple-400" size={18} />
        <h2 className="text-base font-bold text-white">Delivery Method</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 xl:mb-6">
        {methods.map((m) => {
          const isSelected = currentSelected === m.id && m.enabled;
          return (
            <button
              type="button"
              key={m.id}
              disabled={!m.enabled}
              onClick={() => m.enabled && handleSelect(m.id)}
              className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left transition ${
                !m.enabled
                  ? "border-[#2a2a3e]/60 bg-[#13132a]/50 opacity-45 cursor-not-allowed"
                  : isSelected
                  ? "border-purple-500 bg-[#1a0a3e] cursor-pointer"
                  : "border-[#2a2a3e] bg-[#13132a] hover:border-purple-500/50 cursor-pointer"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 flex-shrink-0 ${
                    isSelected ? "border-purple-500" : "border-[#3a3a5e]"
                  }`}
                >
                  {isSelected && (
                    <div className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{m.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {m.enabled ? m.sub : "Currently Unavailable"}
                  </p>
                </div>
              </div>
              <span className="text-sm font-semibold text-white ml-4 flex-shrink-0">
                {m.price === 0 && m.enabled ? "Free" : fmt(m.price)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Continue Button (Desktop — shown inside OrderSummary on mobile/tablet) */}
      <button
        type="button"
        onClick={onContinue}
        className="group hidden xl:flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 transition px-8 py-3.5 font-semibold text-white cursor-pointer"
      >
        Continue to Payment
        <FiArrowRight size={17} className="transition group-hover:translate-x-1" />
      </button>
    </div>
  );
};

export default DeliveryMethod;
