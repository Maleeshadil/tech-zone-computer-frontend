import {
  AiOutlineProduct,
  AiOutlinePlus,
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineInfoCircle,
  AiOutlineEdit,
  AiOutlineDelete,
  AiOutlineSearch,
  AiOutlineFilter,
  AiOutlineImport,
} from "react-icons/ai";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import { useState } from "react";

const AdminProductPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className=" h-full flex flex-col items-center text-white border-2 border-white/10 rounded-lg bg-[#0e1423]">
      <div className="min-h-[80px] md:min-h-[100px] w-full admin-page-header p-3 md:p-4 rounded-tl-lg rounded-tr-lg shadow-2xl">
        <div className="flex flex-row items-center justify-between w-full h-full gap-2 md:gap-4">
          {/* Left Section (Icon + Text) */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="bg-[#4F5BDB] p-1.5 md:p-2 rounded">
              <AiOutlineProduct className="text-lg md:text-2xl text-white" />
            </div>

            <div>
              <h2 className="text-base md:text-xl font-semibold leading-tight">
                Products
              </h2>
              <p className="text-white/60 text-[10px] md:text-sm mt-0.5">
                Manage your store inventory with ease
              </p>
            </div>
          </div>

          {/* Right Section (Buttons) */}
          <div className="flex items-center">
            {/* Add New Product */}
            <Link
              to="/admin/add-product"
              className="px-2.5 md:px-4 py-1.5 md:py-2  admin-product-bt-bg text-xs md:text-sm text-white rounded flex items-center gap-1.5 md:gap-2 hover:bg-[#4532eb] transition-colors whitespace-nowrap"
            >
              <AiOutlinePlus className="text-base md:text-xl" />
              <span className="hidden sm:inline">Add New Product</span>
              <span className="sm:hidden">Add</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full p-2 md:p-4">
        <div className="border border-white/5 p-3 md:p-4 bg-[#0e1624] w-full flex shadow-2xl rounded-lg">
          <div className="flex flex-col md:flex-row items-stretch md:items-center w-full gap-3">
            {/* Mobile: Search and Filter Toggle */}
            <div className="flex md:hidden items-center gap-2 w-full">
              <div className="relative flex-1">
                <AiOutlineSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-[#e3ddef] text-xl" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-2 pr-10 py-2 bg-[#0e1524] text-white text-sm rounded-md border-2 border-white/10 focus:border-[#4f3cec] focus:outline-none"
                />
              </div>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="px-3 py-2 bg-[#1f2a44] text-white rounded-lg border border-white/10 hover:border-[#1e2a46] transition-colors flex items-center gap-2"
              >
                <AiOutlineFilter className="text-lg" />
              </button>
            </div>

            {/* Mobile: Filter Options (Collapsible) */}
            {isFilterOpen && (
              <div className="flex md:hidden flex-col gap-3 w-full">
                <div className="w-full">
                  <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
                    <option>All category</option>
                    <option>Laptop</option>
                    <option>Desktop</option>
                    <option>Mobile</option>
                  </select>
                </div>
                <div className="w-full">
                  <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
                    <option>All Availability</option>
                    <option>Available</option>
                    <option>Out of Stock</option>
                  </select>
                </div>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full px-4 py-2 bg-[#4f3cec] text-white rounded hover:bg-[#4532eb] transition-colors"
                >
                  Apply
                </button>
              </div>
            )}

            {/* Desktop: Left side group - Search and selects */}
            <div className="hidden md:flex items-center gap-3 flex-1">
              <div className="relative w-64">
                <AiOutlineSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-[#e3ddef] text-xl" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-2 pr-10 py-2 bg-[#0e1524] text-white text-sm rounded-md border-2 border-white/10 focus:border-[#4f3cec] focus:outline-none"
                />
              </div>
              <div className="w-auto min-w-[150px]">
                <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
                  <option>All category</option>
                  <option>Laptop</option>
                  <option>Desktop</option>
                  <option>Mobile</option>
                </select>
              </div>
              <div className="w-auto min-w-[150px]">
                <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
                  <option>All Availability</option>
                  <option>Available</option>
                  <option>Out of Stock</option>
                </select>
              </div>
            </div>

            {/* Desktop: Right side - Filter button */}
            <div className="hidden md:block w-auto">
              <button className="w-auto px-4 py-2 bg-[#1e2943] text-white rounded-lg border border-white/10 hover:border-[#1e2a46] transition-colors flex justify-center items-center gap-2">
                <AiOutlineFilter className="text-lg" />
                Filter
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full p-2 md:p-4">
        <div className="w-full bg-[#0e1624] border-white/5 rounded-tr-lg rounded-tl-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-[#192132]">
                  <th className="text-left text-[#757e8f] text-xs font-medium py-3 px-4 whitespace-nowrap w-20">
                    Image
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Product ID
                  </th>
                  <th className="text-left text-[#757e8f] text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Name
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Price
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Labelled Price
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Brand
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Model
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Category
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Availability
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Stock
                  </th>
                  <th className="text-left text-[#757e8f]  text-xs font-medium py-3 px-4 whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Link
        to="/admin/add-product"
        className="fixed bottom-8 right-8 w-[64px] h-[64px] admin-product-bt-bg flex justify-center items-center text-white text-3xl rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
      >
        <FaPlus className="text-[#fefefe]" />
      </Link>
    </div>
  );
};

export default AdminProductPage;
