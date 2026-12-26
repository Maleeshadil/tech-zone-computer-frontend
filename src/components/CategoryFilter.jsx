import { useState } from "react";
import { CiLaptop, CiMonitor, CiHardDrive } from "react-icons/ci";
import { GoCpu } from "react-icons/go";
import { BsCpu, BsMouse, BsKeyboard } from "react-icons/bs";
import { FiGrid } from "react-icons/fi";
import { AiOutlineDown, AiOutlineUp } from "react-icons/ai";

const categoryMeta = [
  { name: "All", displayName: "All Products", icon: FiGrid },
  { name: "Laptop", displayName: "Laptops", icon: CiLaptop },
  { name: "Monitor", displayName: "Monitors", icon: CiMonitor },
  { name: "Mobile", displayName: "Mobiles", icon: CiLaptop },
  { name: "Graphic Card", displayName: "Graphic Cards", icon: BsCpu },
  { name: "Mouse", displayName: "Mice", icon: BsMouse },
  { name: "Keyboard", displayName: "Keyboards", icon: BsKeyboard },
  { name: "Processor", displayName: "Processors", icon: GoCpu },
  { name: "Storage", displayName: "Storage", icon: CiHardDrive },
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory, filterCounts }) => {
  const [showAll, setShowAll] = useState(false);

  const categoriesWithCounts = categoryMeta.map((cat) => {
    const count =
      cat.name === "All"
        ? filterCounts?.total || 0
        : filterCounts?.categories?.[cat.name] || 0;
    return {
      ...cat,
      count,
    };
  });

  const visibleCategories = showAll
    ? categoriesWithCounts
    : categoriesWithCounts.slice(0, 4);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 mb-5 shadow-lg">
      <h3 className="text-base font-semibold mb-4 text-white font-inter tracking-wide">
        Categories
      </h3>

      <div
        className={`space-y-1.5 ${
          showAll
            ? "max-h-60 overflow-y-auto overscroll-contain dark-scrollbar pr-1"
            : ""
        }`}
      >
        {visibleCategories.map((category) => {
          const isActive = selectedCategory === category.name;
          const Icon = category.icon;

          return (
            <button
              type="button"
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all font-inter text-sm cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[#5b47fb]/25 via-[#4346e8]/20 to-[#2563eb]/20 border border-[#6c63ff]/60 text-white shadow-[0_0_16px_-4px_rgba(91,71,251,0.45)]"
                  : "border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                {Icon && (
                  <Icon
                    size={17}
                    className={isActive ? "text-[#8b9dff]" : "text-slate-400"}
                  />
                )}
                <span className={isActive ? "font-semibold" : "font-medium"}>
                  {category.displayName}
                </span>
              </div>

              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  isActive
                    ? "bg-[#5b47fb]/30 text-indigo-200"
                    : "text-slate-400"
                }`}
              >
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      {categoriesWithCounts.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-white/10 bg-[#080f20] text-indigo-400 hover:text-indigo-300 hover:border-[#6c63ff]/40 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
        >
          {showAll ? (
            <>
              View Less <AiOutlineUp size={12} />
            </>
          ) : (
            <>
              View More ({categoriesWithCounts.length - 4}){" "}
              <AiOutlineDown size={12} />
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default CategoryFilter;
