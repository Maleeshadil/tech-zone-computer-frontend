import { useState } from "react";
import { FiTruck, FiArrowRight } from "react-icons/fi";
import {
  DELIVERY_METHODS,
  DEFAULT_DELIVERY_METHOD,
} from "../../data/deliveryMethods.js";

const fmt = (n) => `Rs. ${n.toLocaleString()}`;

const DeliveryMethod = ({ selected, onSelect, onContinue }) => {
  const [internalSelected, setInternalSelected] = useState(
    DEFAULT_DELIVERY_METHOD.id
  );
  const currentSelected = selected ?? internalSelected;
  const handleSelect = onSelect ?? setInternalSelected;

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-6 mb-5">
      <div className="flex items-center gap-2 mb-5">
        <FiTruck className="text-purple-400" size={18} />
        <h2 className="text-base font-bold text-white">Delivery Method</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 xl:mb-6">
        {DELIVERY_METHODS.map((m) => {
          const isSelected = currentSelected === m.id;
          return (
            <button
              type="button"
              key={m.id}
              onClick={() => handleSelect(m.id)}
              className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left transition cursor-pointer
                ${isSelected ? "border-purple-500 bg-[#1a0a3e]" : "border-[#2a2a3e] bg-[#13132a] hover:border-purple-500/50"}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 flex-shrink-0
                    ${isSelected ? "border-purple-500" : "border-[#3a3a5e]"}`}
                >
                  {isSelected && <div className="h-2.5 w-2.5 rounded-full bg-purple-500" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{m.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{m.sub}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-white ml-4 flex-shrink-0">{fmt(m.price)}</span>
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
