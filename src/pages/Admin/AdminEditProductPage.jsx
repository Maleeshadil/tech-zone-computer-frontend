import {
  AiOutlineProduct,
  AiOutlinePlus,
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineInfoCircle,
  AiOutlineCloseCircle,
} from "react-icons/ai";
import { CiTrash } from "react-icons/ci";
import { FiImage, FiSliders, FiTag, FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate, useParams } from "react-router-dom";
import { productValidation } from "../../validations/ProductValidation";
import { useState, useEffect, useRef } from "react";
import api from "../../utils/api";
import mediaUpload from "../../utils/mediaUpload";
import toast from "react-hot-toast";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#5b47fb] focus:outline-none transition-colors";
const labelClass = "block text-xs font-semibold tracking-wide text-slate-300 mb-2";

const AdminEditProductPage = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
    "Color",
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
    if (submitting) return;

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
      setSubmitting(true);
      // Upload new image files
      let newUploadedUrls = [];
      if (newImageFiles.length > 0) {
        newUploadedUrls = await Promise.all(
          newImageFiles.map((file) => mediaUpload(file, { standardize: true })),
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
        productDataToSubmit,
      );

      toast.success(res.data.message || "Product updated successfully!");

      navigate("/admin/products");
    } catch (error) {
      console.error("Failed to update product:", error);
      toast.error("Failed to update product.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ThreeDotsAnimation />
      </div>
    );
  }

  return (
    <div className="w-full text-white space-y-5 pb-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0c1328] via-[#13173a] to-[#0c1328] px-6 py-5 shadow-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-96 rounded-full bg-[#5b47fb]/20 blur-3xl"
        />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6d28d9] to-[#4f46e5] shadow-[0_0_20px_rgba(109,40,217,0.45)]">
              <AiOutlineProduct className="text-2xl text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Link
                  to="/admin/products"
                  className="text-xs text-slate-400 hover:text-white transition inline-flex items-center gap-1"
                >
                  <FiArrowLeft size={12} />
                  Products
                </Link>
                <span className="text-xs text-slate-600">/</span>
                <span className="text-xs text-purple-300 font-medium">
                  {productData.productId || "Edit Product"}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5">
                Edit Product
              </h1>
              <p className="text-xs sm:text-sm text-slate-300/80 mt-0.5">
                Edit the product details and update your store
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link
              to="/admin/products"
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl border border-white/10 bg-[#080f20] text-xs sm:text-sm font-medium text-slate-200 flex items-center justify-center gap-2 hover:border-white/25 hover:text-white transition"
            >
              <AiOutlineClose />
              Cancel
            </Link>
            <button
              type="button"
              disabled={submitting}
              onClick={handleUpdate}
              className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#10b981] to-[#059669] hover:brightness-110 text-xs sm:text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-[0_6px_18px_-4px_rgba(16,185,129,0.55)] transition cursor-pointer disabled:opacity-60"
            >
              <AiOutlineCheck />
              <span className="hidden sm:inline">
                {submitting ? "Updating..." : "Update product"}
              </span>
              <span className="sm:hidden">
                {submitting ? "Updating..." : "Update"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Form Card */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl">
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-white/10">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
            <FiTag size={15} />
          </div>
          <h2 className="text-base font-bold text-white">Product Details</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="lg:col-span-2">
            <label className={labelClass}>Product ID</label>
            <input
              type="text"
              name="productId"
              value={productData.productId}
              disabled
              className={`${inputClass} text-slate-400 opacity-70 cursor-not-allowed`}
            />
          </div>

          <div className="lg:col-span-4">
            <label className={labelClass}>Name</label>
            <input
              type="text"
              name="name"
              value={productData.name}
              onChange={handleInputChange}
              className={inputClass}
            />
            {errors.name && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.name}</p>
            )}
          </div>

          <div className="sm:col-span-2 lg:col-span-6">
            <label className={labelClass}>
              Alternative Names (comma separated)
            </label>
            <input
              type="text"
              name="altNames"
              value={productData.altNames}
              onChange={handleInputChange}
              className={inputClass}
            />
            {errors.altNames && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.altNames}</p>
            )}
          </div>

          <div className="lg:col-span-2">
            <label className={labelClass}>Price (Rs.)</label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleInputChange}
              className={inputClass}
            />
            {errors.price && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.price}</p>
            )}
          </div>

          <div className="lg:col-span-2">
            <label className={labelClass}>Labelled Price (Rs.)</label>
            <input
              type="number"
              name="labelledPrice"
              value={productData.labelledPrice}
              onChange={handleInputChange}
              className={inputClass}
            />
            {errors.labelledPrice && (
              <p className="text-rose-400 text-xs mt-1.5">
                {errors.labelledPrice}
              </p>
            )}
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <label className={labelClass}>Category</label>
            <select
              className={inputClass}
              name="category"
              value={productData.category}
              onChange={handleInputChange}
            >
              <option className="bg-[#080f20]">Laptop</option>
              <option className="bg-[#080f20]">Monitor</option>
              <option className="bg-[#080f20]">Mobile</option>
              <option className="bg-[#080f20]">Graphic Card</option>
              <option className="bg-[#080f20]">KeyBoard</option>
              <option className="bg-[#080f20]">Mouse</option>
            </select>
            {errors.category && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.category}</p>
            )}
          </div>

          {/* Images */}
          <div className="sm:col-span-2 lg:col-span-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold tracking-wide text-slate-300 flex items-center gap-1.5">
                <FiImage size={14} className="text-purple-400" />
                Images
                <span className="ml-2 rounded-md border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[10px] font-medium text-purple-300">
                  800×600 (4:3) • WebP Optimized
                </span>
              </label>
              <span className="text-xs text-slate-400">
                {existingImages.length} existing + {newImageFiles.length} new{" "}
                {existingImages.length + newImageFiles.length === 1
                  ? "image"
                  : "images"}
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080f20] p-4">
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

              <div className="flex gap-3 flex-wrap items-center">
                {existingImages.map((url, index) => (
                  <div key={`existing-${index}`} className="relative w-20 h-20">
                    <img
                      src={url}
                      alt={`existing-${index}`}
                      className="w-full h-full object-cover rounded-xl border border-white/15 bg-[#0b1224]"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(index)}
                      className="absolute -top-2 -right-2 bg-rose-500 rounded-full p-0.5 hover:bg-rose-600 transition-colors shadow-md cursor-pointer"
                    >
                      <AiOutlineCloseCircle className="text-white text-lg" />
                    </button>
                  </div>
                ))}

                {newImageFiles.map((file, index) => (
                  <div key={`new-${index}`} className="relative w-20 h-20">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`new-${index}`}
                      className="w-full h-full object-cover rounded-xl border-2 border-[#5b47fb] bg-[#0b1224]"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute -top-2 -right-2 bg-rose-500 rounded-full p-0.5 hover:bg-rose-600 transition-colors shadow-md cursor-pointer"
                    >
                      <AiOutlineCloseCircle className="text-white text-lg" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-20 h-20 border-2 border-dashed border-white/15 rounded-xl flex flex-col items-center justify-center gap-1 hover:border-[#5b47fb] hover:bg-[#5b47fb]/10 transition-all cursor-pointer"
                >
                  <AiOutlinePlus className="text-xl text-purple-400" />
                  <span className="text-[10px] text-slate-400">Upload</span>
                </button>
              </div>
              {errors.images && (
                <p className="text-rose-400 text-xs mt-2">{errors.images}</p>
              )}
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-6">
            <label className={labelClass}>Description</label>
            <textarea
              rows="4"
              className={`${inputClass} resize-y`}
              name="description"
              value={productData.description}
              onChange={handleInputChange}
            ></textarea>
            {errors.description && (
              <p className="text-rose-400 text-xs mt-1.5">
                {errors.description}
              </p>
            )}
          </div>

          <div className="lg:col-span-1">
            <label className={labelClass}>Brand</label>
            <select
              className={inputClass}
              name="brand"
              value={productData.brand}
              onChange={handleInputChange}
            >
              <option value="Apple" className="bg-[#080f20]">Apple</option>
              <option value="Samsung" className="bg-[#080f20]">Samsung</option>
              <option value="Sony" className="bg-[#080f20]">Sony</option>
              <option value="Dell" className="bg-[#080f20]">Dell</option>
              <option value="HP" className="bg-[#080f20]">HP</option>
              <option value="Lenovo" className="bg-[#080f20]">Lenovo</option>
              <option value="Asus" className="bg-[#080f20]">Asus</option>
              <option value="Acer" className="bg-[#080f20]">Acer</option>
              <option value="Nvidia" className="bg-[#080f20]">Nvidia</option>
              <option value="AMD" className="bg-[#080f20]">AMD</option>
              <option value="MSI" className="bg-[#080f20]">MSI</option>
              <option value="Others" className="bg-[#080f20]">Others</option>
            </select>
            {errors.brand && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.brand}</p>
            )}
          </div>

          <div className="lg:col-span-2">
            <label className={labelClass}>Model</label>
            <input
              type="text"
              className={inputClass}
              name="model"
              value={productData.model}
              onChange={handleInputChange}
            />
            {errors.model && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.model}</p>
            )}
          </div>

          <div className="lg:col-span-1">
            <label className={labelClass}>Stock</label>
            <input
              type="number"
              className={inputClass}
              name="stock"
              value={productData.stock}
              onChange={handleInputChange}
            />
            {errors.stock && (
              <p className="text-rose-400 text-xs mt-1.5">{errors.stock}</p>
            )}
          </div>

          <div className="lg:col-span-1">
            <label className={labelClass}>Availability</label>
            <select
              className={inputClass}
              name="isAvailable"
              value={productData.isAvailable}
              onChange={handleInputChange}
            >
              <option value={true} className="bg-[#080f20]">
                Available
              </option>
              <option value={false} className="bg-[#080f20]">
                Out of Stock
              </option>
            </select>
            {errors.isAvailable && (
              <p className="text-rose-400 text-xs mt-1.5">
                {errors.isAvailable}
              </p>
            )}
          </div>

          <div className="lg:col-span-1">
            <label className={labelClass}>New Arrival</label>
            <select
              className={inputClass}
              name="isNewArrival"
              value={productData.isNewArrival}
              onChange={handleInputChange}
            >
              <option value={true} className="bg-[#080f20]">
                Yes
              </option>
              <option value={false} className="bg-[#080f20]">
                No
              </option>
            </select>
            {errors.isNewArrival && (
              <p className="text-rose-400 text-xs mt-1.5">
                {errors.isNewArrival}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Specifications Section */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
              <FiSliders size={15} />
            </div>
            <h2 className="text-base font-bold text-white">Specifications</h2>
          </div>
          <button
            type="button"
            onClick={addSpecification}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 text-xs font-semibold text-white flex items-center gap-1.5 shadow-[0_6px_18px_-4px_rgba(91,71,251,0.55)] transition cursor-pointer"
          >
            <AiOutlinePlus />
            Add Specification
          </button>
        </div>

        {productData.specifications.length === 0 ? (
          <p className="text-xs text-slate-400 py-3">
            No specifications added yet. Click &quot;Add Specification&quot; to include hardware details.
          </p>
        ) : (
          <div className="space-y-3">
            {productData.specifications.map((spec, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row gap-3 items-start sm:items-end rounded-xl border border-white/5 bg-[#0f172e]/70 p-3"
              >
                <div className="w-full sm:w-1/2">
                  <label className="text-slate-400 block mb-1.5 text-xs font-medium">
                    Specification Name
                  </label>
                  <select
                    className={inputClass}
                    value={spec.name}
                    onChange={(e) =>
                      handleSpecificationChange(index, "name", e.target.value)
                    }
                  >
                    <option value="" className="bg-[#080f20]">
                      Select Specification
                    </option>
                    {specificationNames.map((name, idx) => (
                      <option
                        key={`${name}-${idx}`}
                        value={name}
                        className="bg-[#080f20]"
                      >
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-full sm:w-1/2">
                  <label className="text-slate-400 block mb-1.5 text-xs font-medium">
                    Specification Value
                  </label>
                  <input
                    type="text"
                    className={inputClass}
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
                  className="px-3.5 py-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CiTrash className="text-lg" />
                  <span className="sm:hidden text-xs font-medium">Remove</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Note Section */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-lg">
        <h3 className="text-sm font-semibold text-purple-300 mb-2 flex items-center gap-2">
          <AiOutlineInfoCircle className="text-base" />
          Note
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Make sure all information is correct before updating. If no new images
          are selected, the current images will be kept.
        </p>
      </div>
    </div>
  );
};

export default AdminEditProductPage;
