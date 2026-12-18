import { FiMinus, FiPlus } from "react-icons/fi";

const QuantitySelector = ({ quantity, onIncrease, onDecrease }) => {
  return (
    <div className="inline-flex items-center h-9 rounded-lg border border-[#2a2a3e] bg-[#0d0d1a] overflow-hidden">
      <button
        onClick={onDecrease}
        className="flex h-full w-9 items-center justify-center border-r border-[#2a2a3e] text-gray-400 hover:bg-[#1a1a2e] hover:text-white transition"
      >
        <FiMinus size={13} />
      </button>
      <div className="flex w-10 items-center justify-center text-sm font-semibold text-white">
        {quantity}
      </div>
      <button
        onClick={onIncrease}
        className="flex h-full w-9 items-center justify-center border-l border-[#2a2a3e] text-gray-400 hover:bg-[#1a1a2e] hover:text-white transition"
      >
        <FiPlus size={13} />
      </button>
    </div>
  );
};

export default QuantitySelector;
