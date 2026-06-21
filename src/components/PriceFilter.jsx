import { useState } from "react";

const PriceFilter = () => {
  const [price, setPrice] = useState(500000);

  return (
    <div className="bg-[#071321]  border border-slate-800 rounded-2xl p-5 mb-5">
      <div className="flex items-center justify-between mb-4 text-[#f5f5f6] font-inter font-semibold">
        <h3 className="font-inter font-semibold tracking-wider text-[#f5f5f6]">
          Filter By
        </h3>
        <button className="text-sm text-[#543daf]">Clear All</button>
      </div>

      <h3 className="text-sm font-semibold mb-4 text-[#f5f5f6]">Price Range</h3>

      <input
        type="range"
        min="0"
        max="500000"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full accent-blue-600 mb-2"
      />

      <div className="flex justify-between mt-4 gap-2 text-[#f5f5f6] font-inter">
        <div className="flex-1 border border-slate-700 rounded-lg p-2 text-center">
          Rs. 0
        </div>

        <div className="flex-1 border border-slate-700 rounded-lg p-2 text-center text-[#f5f5f6] font-inter">
          Rs. {Number(price).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
