import {
  AiOutlineProduct,
  AiOutlinePlus,
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineInfoCircle,
} from "react-icons/ai";
import api from "../../utils/api";
import { useState, useEffect } from "react";

const AdminEditProductPage = () => {
  const [productData, setProductData] = useState(null);

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const res = await api.get("/products/:id"); // Replace :id with actual product ID
        setProductData(res.data);
      } catch (error) {
        console.error("Failed to fetch product data:", error);
      }
    };

    fetchProductData();
  }, []);

  return (
    <div className=" h-full flex flex-col items-center text-white border-2 border-white/10 rounded-lg bg-[#0e1423]">
      <div className="min-h-[100px] w-full admin-page-header p-4 rounded-tl-lg rounded-tr-lg shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full h-full gap-4">
          {/* Left Section (Icon + Text) */}
          <div className="flex items-center gap-3">
            <div className="bg-[#4F5BDB] p-2 rounded">
              <AiOutlineProduct className="text-xl md:text-2xl text-white" />
            </div>

            <div>
              <h2 className="text-lg md:text-xl font-semibold leading-tight">
                Edit Product
              </h2>
              <p className="text-white/60 text-xs md:text-sm mt-0.5">
                Edit the product details and update your store
              </p>
            </div>
          </div>

          {/* Right Section (Buttons) */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-3 md:px-4 py-2 bg-[#17b156] text-xs md:text-sm text-white rounded flex items-center justify-center gap-2 hover:bg-[#149647] transition-colors">
              <AiOutlineCheck />{" "}
              <span className="hidden sm:inline">Edit product</span>
              <span className="sm:hidden">Edit</span>
            </button>
            <button className="flex-1 md:flex-none px-3 md:px-4 py-2 bg-transparent border-2 border-white/10 rounded text-xs md:text-sm text-white flex items-center justify-center gap-2 hover:bg-white/5 transition-colors">
              <AiOutlineClose />
              Cancel
            </button>
          </div>
        </div>
      </div>
      <div className="w-full p-2 md:p-4">
        <div className="border-white/5 p-3 md:p-4 bg-[#141e2e] w-full flex flex-wrap shadow-2xl rounded-lg">
          <div className="w-full md:w-1/4 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Product ID
            </label>
            <input
              type="text"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-full md:w-3/4 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Name
            </label>
            <input
              type="text"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-full p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Alternative Names (comma separated)
            </label>
            <input
              type="text"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Price (Rs.)
            </label>
            <input
              type="number"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Labelled Price (Rs.)
            </label>
            <input
              type="number"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Category
            </label>
            <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
              <option>Laptop</option>
              <option>Desktop</option>
              <option>Mobile</option>
            </select>
          </div>
          <div className="w-full p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Images
            </label>
            <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
              <input
                type="file"
                multiple
                className="border-2 border-dashed border-[#2b384c] rounded-md p-2 px-4 text-xs md:text-sm hover:border-[#4F5BDB] transition-colors w-full sm:w-auto"
              />
              <span className="text-xs md:text-sm text-white/60">
                files chosen
              </span>
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              <button className="w-16 h-16 sm:w-20 sm:h-20 border-2 border-dashed border-[#2b384c] rounded-md flex items-center justify-center hover:border-[#4F5BDB] transition-colors">
                <AiOutlinePlus className="text-xl sm:text-2xl text-white/40" />
              </button>
            </div>
          </div>
          <div className="w-full p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Description
            </label>
            <textarea
              rows="4"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            ></textarea>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Brand
            </label>
            <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="Sony">Sony</option>
              <option value="Dell">Dell</option>
              <option value="HP">HP</option>
              <option value="Lenovo">Lenovo</option>
              <option value="Asus">Asus</option>
              <option value="Acer">Acer</option>
              <option value="Nvidia">Nvidia</option>
              <option value="AMD">AMD</option>
              <option value="Others">Others</option>
            </select>
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Model
            </label>
            <input
              type="text"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-1/2 sm:w-1/4 lg:w-1/6 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Stock
            </label>
            <input
              type="number"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
          </div>
          <div className="w-1/2 sm:w-1/4 lg:w-1/6 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Availability
            </label>
            <select className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white">
              <option>Available</option>
              <option>Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex gap-4 mt-4">
          {/* Product Preview */}
          <div className="w-1/2 bg-[#141e2e] border border-white/5 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Product Preview</h3>
            <div className="flex gap-3 items-center">
              <img
                src="/placeholder-laptop.jpg"
                alt="Product"
                className="w-16 h-16 rounded-md border border-[#2b384c] object-cover"
              />
              <div>
                <h4 className="text-white/10 font-medium">
                  ASUS ROG Strix G16 Gaming Laptop
                </h4>
                <p className="text-sm text-green-500 flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Available
                </p>
                <p className="text-white font-semibold mt-1">Rs. 525,000.00</p>
              </div>
            </div>
          </div>
          {/* Note */}
          <div className="w-full bg-[#141e2e] border border-white/5 rounded-lg p-3 md:p-4">
            <h3 className="text-base md:text-lg text-[#4553e9] font-semibold mb-2 flex items-center gap-2">
              <AiOutlineInfoCircle />
              Note
            </h3>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed">
              Make sure all information is correct before saving.
            </p>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed mt-1">
              You can edit these details later from the products list.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminEditProductPage;
