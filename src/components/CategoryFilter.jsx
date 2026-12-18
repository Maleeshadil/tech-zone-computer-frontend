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

  // Calculate actual counts from filterCounts
  const categoriesWithCounts = categoryMeta.map((cat) => {
    let count = 0;
    if (cat.name === "All") {
      count = filterCounts?.total || 0;
    } else {
      count = filterCounts?.categories?.[cat.name] || 0;
    }
    return {
      ...cat,
      count,
    };
  });

  // Always show All + Laptop + Monitor + Mobile (first 4) by default
  const visibleCategories = showAll
    ? categoriesWithCounts
    : categoriesWithCounts.slice(0, 4);

  return (
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-5">
      <h3 className="text-lg font-semibold mb-5 text-[#f5f5f6] font-inter tracking-wider ">
        Categories
      </h3>

      <div
        className={`space-y-2 ${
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
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`
                w-full
                flex
                items-center
                justify-between
                px-4
                py-3
                rounded-lg
                transition
                text-[#f5f5f6]
                font-inter
                tracking-wider
                ${isActive ? "filter-bg bg-blue-600/20 border border-blue-600/50" : "hover:bg-slate-800 border border-transparent"}
              `}
            >
              <div className="flex items-center gap-3 text-sm">
                {Icon && <Icon size={18} className={isActive ? "text-blue-500" : ""} />}
                <span>{category.displayName}</span>
              </div>

              <span className={`text-xs ${isActive ? "text-blue-400 font-bold" : "text-slate-400"}`}>
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      {categoriesWithCounts.length > 4 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 text-blue-500 hover:text-blue-400 text-sm font-medium flex items-center gap-2 transition-colors w-full justify-center py-2 border border-slate-800 rounded-lg hover:bg-slate-800"
        >
          {showAll ? (
            <>
              View Less <AiOutlineUp size={12} />
            </>
          ) : (
            <>
              View More ({categoriesWithCounts.length - 4}) <AiOutlineDown size={12} />
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default CategoryFilter;
