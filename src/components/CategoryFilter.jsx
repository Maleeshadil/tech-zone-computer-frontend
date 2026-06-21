import { CiLaptop } from "react-icons/ci";
import { CiMonitor } from "react-icons/ci";
import { GoCpu } from "react-icons/go";
import { CiHardDrive } from "react-icons/ci";

const categories = [
  {
    id: 1,
    name: "All Products",
    count: 48,
    active: true,
  },
  {
    id: 2,
    name: "Laptops",
    count: 12,
    icon: CiLaptop,
  },
  {
    id: 3,
    name: "Desktops",
    count: 8,
    icon: CiMonitor,
  },
  {
    id: 4,
    name: "Processors",
    count: 6,
    icon: GoCpu,
  },
  {
    id: 5,
    name: "Storage",
    count: 4,
    icon: CiHardDrive,
  },
];

const CategoryFilter = () => {
  return (
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-5">
      <h3 className="text-lg font-semibold mb-5 text-[#f5f5f6] font-inter tracking-wider ">
        Categories
      </h3>

      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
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
              ${category.active ? "filter-bg" : "hover:bg-slate-800"}
            `}
          >
            <div className="flex items-center gap-3 text-sm">
              {category.icon && <category.icon size={18} />}
              <span>{category.name}</span>
            </div>

            <span>{category.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
