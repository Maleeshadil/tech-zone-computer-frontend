import {
  AiOutlineProduct,
  AiOutlinePlus,
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineInfoCircle,
  AiOutlineCloseCircle,
} from "react-icons/ai";
import { CiTrash } from "react-icons/ci";
import { Link, useNavigate, useParams } from "react-router-dom";
import { productValidation } from "../../validations/ProductValidation";
import { useState, useEffect, useRef } from "react";
import api from "../../utils/api";
import mediaUpload from "../../utils/mediaUpload";
import toast from "react-hot-toast";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation";

const AdminEditProductPage = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // Existing image URLs from the database
  const [existingImages, setExistingImages] = useState([]);
  // Newly selected files (File objects)
  const [newImageFiles, setNewImageFiles] = useState([]);

  const [productData, setProductData] = useState({
    productId: "",
    name: "",
    altNames: "",
    price: "",
    labelledPrice: "",
    description: "",
    images: [],
    brand: "",
    model: "",
    stock: "",
    category: "",
    isAvailable: true,
    isNewArrival: false,
    specifications: [],
  });

const specificationNames = [
  "Processor",
  "Memory",
  "Display",
  "RAM",
  "Graphics",
  "Storage",
  "GPU",
  "Screen Size",
  "Refresh Rate",
  "Resolution",
  "Panel Type",
  "Battery",
  "Operating System",
  "Warranty",
  "USB Port(s)",
  "Camera",
  "Keyboard",
  "WiFi",
  "Audio",
  "Operating system",
  "Weight",
  "Touchscreen",
  "Color"
];

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/admin/products/${productId}`);
        const product = res.data.data;

        setExistingImages(product.images || []);

        setProductData({
          productId: product.productId || "",
          name: product.name || "",
          altNames: Array.isArray(product.altNames)
            ? product.altNames.join(", ")
            : product.altNames || "",
          price: product.price || "",
          labelledPrice: product.labelledPrice || "",
          description: product.description || "",
          images: product.images || [],
          brand: product.brand || "",
          model: product.model || "",
          stock: product.stock ?? "",
          category: product.category || "",
          isAvailable: product.isAvailable ?? true,
          isNewArrival: product.isNewArrival ?? false,
          specifications: product.specifications || [],
        });
      } catch (error) {
        console.error("Failed to fetch product data:", error);
        toast.error("Failed to fetch product data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [productId]);

  const addSpecification = () => {
    setProductData((prevData) => ({
      ...prevData,
      specifications: [...prevData.specifications, { name: "", value: "" }],
    }));
  };

  const removeSpecification = (index) => {
    setProductData((prevData) => ({
      ...prevData,
      specifications: prevData.specifications.filter((_, i) => i !== index),
    }));
  };

  const handleSpecificationChange = (index, field, value) => {
    setProductData((prevData) => {
      const updatedSpecs = [...prevData.specifications];
      updatedSpecs[index] = { ...updatedSpecs[index], [field]: value };
      return { ...prevData, specifications: updatedSpecs };
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Clear the error for this field if it exists
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
    }
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeNewImage = (index) => {
    setNewImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    // For validation, combine existing images count + new files count
    const totalImages = existingImages.length + newImageFiles.length;
    const dataToValidate = {
      ...productData,
      images: totalImages > 0 ? new Array(totalImages).fill("img") : [],
    };

    const newErrors = productValidation(dataToValidate);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // Upload new image files 
      let newUploadedUrls = [];
      if (newImageFiles.length > 0) {
        newUploadedUrls = await Promise.all(
          newImageFiles.map((file) => mediaUpload(file))
        );
      }

      // Combine existing URLs with newly uploaded URLs
      const finalImages =
        newUploadedUrls.length > 0
          ? [...existingImages, ...newUploadedUrls]
          : existingImages;

      const productDataToSubmit = {
        ...productData,
        images: finalImages,
        altNames: productData.altNames
          .split(",")
          .map((name) => name.trim())
          .filter((name) => name),
      };

      const res = await api.put(
        `/admin/products/${productId}`,
        productDataToSubmit
      );

      toast.success(res.data.message || "Product updated successfully!");

      navigate("/admin/products");
    } catch (error) {
      console.error("Failed to update product:", error);
      toast.error("Failed to update product.");
    }
  };

  if (loading) {
    return <ThreeDotsAnimation />;
  }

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
            <button
              onClick={handleUpdate}
              className="flex-1 md:flex-none px-3 md:px-4 py-2 bg-[#17b156] text-xs md:text-sm text-white rounded flex items-center justify-center gap-2 hover:bg-[#149647] transition-colors"
            >
              <AiOutlineCheck />
              <span className="hidden sm:inline">Update product</span>
              <span className="sm:hidden">Update</span>
            </button>
            <Link
              to="/admin/products"
              className="flex-1 md:flex-none px-3 md:px-4 py-2 bg-transparent border-2 border-white/10 rounded text-xs md:text-sm text-white flex items-center justify-center gap-2 hover:bg-white/5 transition-colors"
            >
              <AiOutlineClose />
              Cancel
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full p-2 md:p-4">
        <div className="border border-white/2 p-3 md:p-4 bg-[#0e1624] w-full flex flex-wrap shadow-2xl rounded-lg">
          <div className="w-full md:w-1/4 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Product ID
            </label>
            <input
              type="text"
              name="productId"
              value={productData.productId}
              disabled
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white/50 cursor-not-allowed"
            />
          </div>
          <div className="w-full md:w-3/4 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={productData.name}
              onChange={handleInputChange}
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>
          <div className="w-full p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Alternative Names (comma separated)
            </label>
            <input
              type="text"
              name="altNames"
              value={productData.altNames}
              onChange={handleInputChange}
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
            {errors.altNames && (
              <p className="text-red-500 text-xs mt-1">{errors.altNames}</p>
            )}
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Price (Rs.)
            </label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleInputChange}
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
            {errors.price && (
              <p className="text-red-500 text-xs mt-1">{errors.price}</p>
            )}
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Labelled Price (Rs.)
            </label>
            <input
              type="number"
              name="labelledPrice"
              value={productData.labelledPrice}
              onChange={handleInputChange}
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
            />
            {errors.labelledPrice && (
              <p className="text-red-500 text-xs mt-1">
                {errors.labelledPrice}
              </p>
            )}
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Category
            </label>
            <select
              className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white"
              name="category"
              value={productData.category}
              onChange={handleInputChange}
            >
              <option>Laptop</option>
              <option>Monitor</option>
              <option>Mobile</option>
              <option>Graphic Card</option>
              <option>KeyBoard</option>
              <option>Mouse</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>
          <div className="w-full p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Images
            </label>
            <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  setNewImageFiles((prev) => [...prev, ...files]);
                }}
              />
              <span className="text-xs md:text-sm text-white/60">
                {existingImages.length} existing + {newImageFiles.length} new{" "}
                {existingImages.length + newImageFiles.length === 1
                  ? "image"
                  : "images"}
              </span>
              {errors.images && (
                <p className="text-red-500 text-xs mt-1">{errors.images}</p>
              )}
            </div>
            <div className="flex gap-2 mt-2 flex-wrap">
              {/* Existing images (from database) */}
              {existingImages.map((url, index) => (
                <div
                  key={`existing-${index}`}
                  className="relative w-16 h-16 sm:w-20 sm:h-20"
                >
                  <img
                    src={url}
                    alt={`existing-${index}`}
                    className="w-full h-full object-cover rounded-md border-2 border-[#2b384c]"
                  />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 rounded-full p-0.5 hover:bg-red-600 transition-colors"
                  >
                    <AiOutlineCloseCircle className="text-white text-lg" />
                  </button>
                </div>
              ))}
              {/* New files (to be uploaded) */}
              {newImageFiles.map((file, index) => (
                <div
                  key={`new-${index}`}
                  className="relative w-16 h-16 sm:w-20 sm:h-20"
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`new-${index}`}
                    className="w-full h-full object-cover rounded-md border-2 border-[#4F5BDB]"
                  />
                  <button
                    type="button"
                    onClick={() => removeNewImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 rounded-full p-0.5 hover:bg-red-600 transition-colors"
                  >
                    <AiOutlineCloseCircle className="text-white text-lg" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-16 h-16 sm:w-20 sm:h-20 border-2 border-dashed border-[#2b384c] rounded-md flex items-center justify-center hover:border-[#4F5BDB] transition-colors"
              >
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
              name="description"
              value={productData.description}
              onChange={handleInputChange}
            ></textarea>
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description}</p>
            )}
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/6 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Brand
            </label>
            <select
              className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white"
              name="brand"
              value={productData.brand}
              onChange={handleInputChange}
            >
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
              <option value="MSI">MSI</option>
              <option value="Others">Others</option>
            </select>
            {errors.brand && (
              <p className="text-red-500 text-xs mt-1">{errors.brand}</p>
            )}
          </div>
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Model
            </label>
            <input
              type="text"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
              name="model"
              value={productData.model}
              onChange={handleInputChange}
            />
            {errors.model && (
              <p className="text-red-500 text-xs mt-1">{errors.model}</p>
            )}
          </div>
          <div className="w-1/2 sm:w-1/4 lg:w-1/6 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Stock
            </label>
            <input
              type="number"
              className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
              name="stock"
              value={productData.stock}
              onChange={handleInputChange}
            />
            {errors.stock && (
              <p className="text-red-500 text-xs mt-1">{errors.stock}</p>
            )}
          </div>
          <div className="w-1/2 sm:w-1/4 lg:w-1/6 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              Availability
            </label>
            <select
              className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white"
              name="isAvailable"
              value={productData.isAvailable}
              onChange={handleInputChange}
            >
              <option value={true}>Available</option>
              <option value={false}>Out of Stock</option>
            </select>
          </div>
          {errors.isAvailable && (
            <p className="text-red-500 text-xs mt-1">{errors.isAvailable}</p>
          )}
          <div className="w-full sm:w-1/2 lg:w-1/6 p-2">
            <label className="text-[#7989a1] block mb-2 font-semibold text-sm">
              New Arrival
            </label>
            <select
              className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white"
              name="isNewArrival"
              value={productData.isNewArrival}
              onChange={handleInputChange}
            >
              <option value={true}>Yes</option>
              <option value={false}>No</option>
            </select>
            {errors.isNewArrival && (
              <p className="text-red-500 text-xs mt-1">{errors.isNewArrival}</p>
            )}
          </div>
        </div>

        {/* Specifications Section */}
        <div className="border border-white/2 p-3 md:p-4 bg-[#0e1624] w-full shadow-2xl rounded-lg mt-4">
          <div className="flex items-center justify-between mb-4">
            <label className="text-[#7989a1] font-semibold text-sm">
              Specifications
            </label>
            <button
              type="button"
              onClick={addSpecification}
              className="px-3 py-1.5 bg-[#4F5BDB] text-xs text-white rounded flex items-center gap-1 hover:bg-[#3f4bc7] transition-colors"
            >
              <AiOutlinePlus />
              Add Specification
            </button>
          </div>
          <div className="space-y-3">
            {productData.specifications.map((spec, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row gap-2 items-start sm:items-end"
              >
                <div className="w-full sm:w-1/2">
                  <label className="text-[#7989a1] block mb-1 text-xs">
                    Specification Name
                  </label>
                  <select
                    className="border border-[#2b384c] rounded-md p-2 w-full bg-transparent text-sm text-white"
                    value={spec.name}
                    onChange={(e) =>
                      handleSpecificationChange(index, "name", e.target.value)
                    }
                  >
                    <option value="">Select Specification</option>
                    {specificationNames.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-full sm:w-1/2">
                  <label className="text-[#7989a1] block mb-1 text-xs">
                    Specification Value
                  </label>
                  <input
                    type="text"
                    className="border border-[#2b384c] rounded-md p-2 w-full text-sm bg-transparent text-white"
                    value={spec.value}
                    onChange={(e) =>
                      handleSpecificationChange(index, "value", e.target.value)
                    }
                    placeholder="Enter value"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeSpecification(index)}
                  className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  <CiTrash className="text-lg" />
                  <span className="sm:hidden">Remove</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex gap-4 mt-4">
          {/* Note */}
          <div className="w-full bg-[#0e1624] border border-white/5 rounded-lg p-3 md:p-4">
            <h3 className="text-base md:text-lg text-[#4b58e9] font-medium mb-2 flex items-center gap-2">
              <AiOutlineInfoCircle />
              Note
            </h3>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed">
              Make sure all information is correct before updating.
            </p>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed mt-1">
              If no new images are selected, the current images will be kept.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminEditProductPage;
