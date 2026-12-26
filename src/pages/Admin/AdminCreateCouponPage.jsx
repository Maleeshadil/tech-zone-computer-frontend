import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiTag,
  FiPlus,
  FiSave,
  FiArrowLeft,
  FiX,
  FiCheck,
} from "react-icons/fi";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const toDateInput = (dateValue) => {
  if (!dateValue) return "";
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
};

const INITIAL_FORM = {
  name: "",
  code: "",
  discountType: "percentage",
  discountValue: "",
  minimumOrder: "",
  maximumDiscount: "",
  startDate: "",
  expiryDate: "",
  usageLimit: "",
  perUserLimit: "",
  isActive: true,
  restrictionType: "all",
  restrictedCategories: [],
  restrictedProducts: [],
  restrictedBrands: [],
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#5b47fb] focus:outline-none transition-colors";
const labelClass = "block text-xs font-semibold text-slate-300 mb-1.5";

const AdminCreateCouponPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [loadingCoupon, setLoadingCoupon] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);

  const [catalogProducts, setCatalogProducts] = useState([]);
  const [restrictionModalOpen, setRestrictionModalOpen] = useState(false);
  const [restrictionSearch, setRestrictionSearch] = useState("");

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const res = await api.get("/admin/products", {
          params: { all: "true" },
        });
        setCatalogProducts(res.data?.data || []);
      } catch {
        // Ignore catalog load failure
      }
    };
    fetchCatalog();
  }, []);

  useEffect(() => {
    if (!id) return;
    const fetchCoupon = async () => {
      try {
        setLoadingCoupon(true);
        const res = await api.get(`/coupons/admin/${id}`);
        const coupon = res.data?.data;
        if (!coupon) {
          toast.error("Coupon not found");
          navigate("/admin/promotions/coupons");
          return;
        }
        setForm({
          name: coupon.name || "",
          code: coupon.code || "",
          discountType: coupon.discountType || "percentage",
          discountValue: String(coupon.discountValue ?? ""),
          minimumOrder: String(coupon.minimumOrder ?? ""),
          maximumDiscount:
            coupon.maximumDiscount !== null &&
            coupon.maximumDiscount !== undefined
              ? String(coupon.maximumDiscount)
              : "",
          startDate: toDateInput(coupon.startDate),
          expiryDate: toDateInput(coupon.expiryDate),
          usageLimit:
            coupon.usageLimit !== null && coupon.usageLimit !== undefined
              ? String(coupon.usageLimit)
              : "",
          perUserLimit:
            coupon.perUserLimit !== null && coupon.perUserLimit !== undefined
              ? String(coupon.perUserLimit)
              : "",
          isActive: Boolean(coupon.isActive),
          restrictionType: coupon.restrictionType || "all",
          restrictedCategories: coupon.restrictedCategories || [],
          restrictedProducts: coupon.restrictedProducts || [],
          restrictedBrands: coupon.restrictedBrands || [],
        });
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load coupon.");
        navigate("/admin/promotions/coupons");
      } finally {
        setLoadingCoupon(false);
      }
    };
    fetchCoupon();
  }, [id, navigate]);

  const availableCategories = Array.from(
    new Set(catalogProducts.map((p) => p.category).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b));

  const availableBrands = Array.from(
    new Set(catalogProducts.map((p) => p.brand).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim()) {
      toast.error("Please enter a coupon name");
      return;
    }
    if (!form.code.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }
    if (!form.discountValue || Number(form.discountValue) <= 0) {
      toast.error("Please enter a valid discount value");
      return;
    }
    if (!form.startDate || !form.expiryDate) {
      toast.error("Please select start date and expiry date");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...form,
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        discountValue: Number(form.discountValue),
        minimumOrder: Number(form.minimumOrder || 0),
        maximumDiscount:
          form.maximumDiscount !== "" ? Number(form.maximumDiscount) : null,
        usageLimit:
          form.usageLimit !== "" ? parseInt(form.usageLimit, 10) : null,
        perUserLimit:
          form.perUserLimit !== "" ? parseInt(form.perUserLimit, 10) : null,
      };

      if (isEditing) {
        await api.put(`/coupons/admin/${id}`, payload);
        toast.success("Coupon updated successfully!");
      } else {
        await api.post("/coupons/admin", payload);
        toast.success("Coupon created successfully!");
      }

      navigate("/admin/promotions/coupons");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save coupon.");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleRestrictionItem = (field, value) => {
    setForm((prev) => {
      const current = prev[field] || [];
      const exists = current.includes(value);
      return {
        ...prev,
        [field]: exists
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });
  };

  const restrictionCount =
    form.restrictionType === "categories"
      ? form.restrictedCategories.length
      : form.restrictionType === "products"
      ? form.restrictedProducts.length
      : form.restrictionType === "brands"
      ? form.restrictedBrands.length
      : 0;

  if (loadingCoupon) {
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
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6d28d9] to-[#4f46e5] shadow-[0_0_20px_rgba(109,40,217,0.45)]">
              <FiTag size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                {isEditing ? "Edit Coupon Code" : "Create Coupon Code"}
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                {isEditing
                  ? "Update discount rules and validity dates"
                  : "Configure a new discount coupon for your customers"}
              </p>
            </div>
          </div>

          <Link
            to="/admin/promotions/coupons"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0b1224]/80 hover:border-purple-500/40 px-4 py-2.5 text-sm font-medium text-slate-200 transition self-start sm:self-auto"
          >
            <FiArrowLeft size={16} />
            Back to Coupons
          </Link>
        </div>
      </div>

      {/* Create / Edit Coupon Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#6d28d9] to-[#4f46e5] text-white">
            <FiPlus size={16} />
          </div>
          <h2 className="text-base font-bold text-white">
            {isEditing ? "Edit Coupon" : "Create New Coupon"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {/* Col 1 */}
          <div className="space-y-4">
            <div>
              <label className={labelClass}>
                Coupon Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Black Friday Sale"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Coupon Code <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value.toUpperCase() })
                }
                placeholder="e.g. BF2025"
                className={`${inputClass} uppercase tracking-wider`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Discount Type <span className="text-rose-400">*</span>
              </label>
              <div className="flex items-center gap-5 pt-1">
                {[
                  { id: "percentage", label: "Percentage" },
                  { id: "fixed", label: "Fixed" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2 text-sm text-slate-200 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="discountType"
                      checked={form.discountType === opt.id}
                      onChange={() =>
                        setForm({ ...form, discountType: opt.id })
                      }
                      className="accent-[#6d28d9] h-4 w-4 cursor-pointer"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Discount Value <span className="text-rose-400">*</span>
              </label>
              <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#080f20] focus-within:border-[#5b47fb]">
                {form.discountType === "fixed" && (
                  <span className="flex items-center border-r border-white/10 bg-[#0f172e] px-3 text-xs font-semibold text-slate-300">
                    Rs.
                  </span>
                )}
                <input
                  type="number"
                  min="1"
                  max={form.discountType === "percentage" ? "100" : undefined}
                  value={form.discountValue}
                  onChange={(e) =>
                    setForm({ ...form, discountValue: e.target.value })
                  }
                  placeholder={
                    form.discountType === "percentage" ? "e.g. 20" : "e.g. 500"
                  }
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                {form.discountType === "percentage" && (
                  <span className="flex items-center border-l border-white/10 bg-[#0f172e] px-3.5 text-xs font-semibold text-slate-300">
                    %
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <div>
              <label className={labelClass}>
                Minimum Order <span className="text-rose-400">*</span>
              </label>
              <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#080f20] focus-within:border-[#5b47fb]">
                <span className="flex items-center border-r border-white/10 bg-[#0f172e] px-3 text-xs font-semibold text-slate-300">
                  Rs.
                </span>
                <input
                  type="number"
                  min="0"
                  value={form.minimumOrder}
                  onChange={(e) =>
                    setForm({ ...form, minimumOrder: e.target.value })
                  }
                  placeholder="e.g. 500"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Maximum Discount</label>
              <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#080f20] focus-within:border-[#5b47fb]">
                <span className="flex items-center border-r border-white/10 bg-[#0f172e] px-3 text-xs font-semibold text-slate-300">
                  Rs.
                </span>
                <input
                  type="number"
                  min="0"
                  value={form.maximumDiscount}
                  onChange={(e) =>
                    setForm({ ...form, maximumDiscount: e.target.value })
                  }
                  placeholder="e.g. 1000"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Start Date <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm({ ...form, startDate: e.target.value })
                }
                className={`${inputClass} [color-scheme:dark]`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Expiry Date <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) =>
                  setForm({ ...form, expiryDate: e.target.value })
                }
                className={`${inputClass} [color-scheme:dark]`}
              />
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Usage Limit</label>
              <input
                type="number"
                min="1"
                value={form.usageLimit}
                onChange={(e) =>
                  setForm({ ...form, usageLimit: e.target.value })
                }
                placeholder="e.g. 1000"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Per User Limit</label>
              <input
                type="number"
                min="1"
                value={form.perUserLimit}
                onChange={(e) =>
                  setForm({ ...form, perUserLimit: e.target.value })
                }
                placeholder="e.g. 1"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Status</label>
              <button
                type="button"
                role="switch"
                aria-checked={form.isActive}
                onClick={() =>
                  setForm((prev) => ({ ...prev, isActive: !prev.isActive }))
                }
                className="mt-1 inline-flex items-center gap-3 cursor-pointer"
              >
                <span
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    form.isActive ? "bg-[#6d28d9]" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      form.isActive ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </span>
                <span className="text-sm font-medium text-slate-200">
                  {form.isActive ? "Active" : "Inactive"}
                </span>
              </button>
            </div>
          </div>

          {/* Col 4: Product / Category Restrictions */}
          <div className="rounded-xl border border-white/10 bg-[#080f20]/60 p-4 flex flex-col justify-between space-y-4">
            <div>
              <p className="text-xs font-semibold text-white mb-3">
                Product / Category Restrictions
              </p>
              <div className="space-y-2.5">
                {[
                  { id: "all", label: "All Products" },
                  { id: "categories", label: "Specific Categories" },
                  { id: "products", label: "Specific Products" },
                  { id: "brands", label: "Selected Brands" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="restrictionType"
                      checked={form.restrictionType === opt.id}
                      onChange={() =>
                        setForm({ ...form, restrictionType: opt.id })
                      }
                      className="accent-[#6d28d9] h-4 w-4 cursor-pointer"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={form.restrictionType === "all"}
              onClick={() => {
                setRestrictionSearch("");
                setRestrictionModalOpen(true);
              }}
              className={`w-full flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                form.restrictionType === "all"
                  ? "border-white/5 bg-white/[0.02] text-slate-500 cursor-not-allowed"
                  : "border-[#5b47fb]/40 bg-[#121a36] text-purple-200 hover:border-[#6d28d9] cursor-pointer"
              }`}
            >
              <FiTag size={13} />
              {form.restrictionType === "all"
                ? "Select Categories / Products / Brands"
                : `Selected (${restrictionCount}) — Configure`}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] via-[#6d28d9] to-[#4f46e5] hover:brightness-110 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_-6px_rgba(91,71,251,0.65)] transition cursor-pointer disabled:opacity-60"
        >
          <FiSave size={16} />
          {submitting
            ? isEditing
              ? "Updating Coupon..."
              : "Creating Coupon..."
            : isEditing
            ? "Update Coupon"
            : "Create Coupon"}
        </button>
      </form>

      {/* Restriction Selector Modal */}
      {restrictionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setRestrictionModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <h3 className="text-base font-bold">
                Select{" "}
                {form.restrictionType === "categories"
                  ? "Categories"
                  : form.restrictionType === "brands"
                  ? "Brands"
                  : "Products"}
              </h3>
              <button
                type="button"
                onClick={() => setRestrictionModalOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-4 border-b border-white/10">
              <input
                type="text"
                value={restrictionSearch}
                onChange={(e) => setRestrictionSearch(e.target.value)}
                placeholder="Search..."
                className={inputClass}
              />
            </div>

            <div className="flex-1 overflow-y-auto dark-scrollbar p-4 space-y-2">
              {form.restrictionType === "categories" &&
                availableCategories
                  .filter((c) =>
                    c.toLowerCase().includes(restrictionSearch.toLowerCase()),
                  )
                  .map((cat) => {
                    const checked = form.restrictedCategories.includes(cat);
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() =>
                          toggleRestrictionItem("restrictedCategories", cat)
                        }
                        className={`w-full flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm cursor-pointer ${
                          checked
                            ? "border-[#5b47fb] bg-[#5b47fb]/20 text-white"
                            : "border-white/10 bg-[#0f172e] text-slate-300"
                        }`}
                      >
                        <span>{cat}</span>
                        {checked && (
                          <FiCheck size={15} className="text-purple-400" />
                        )}
                      </button>
                    );
                  })}

              {form.restrictionType === "brands" &&
                availableBrands
                  .filter((b) =>
                    b.toLowerCase().includes(restrictionSearch.toLowerCase()),
                  )
                  .map((brand) => {
                    const checked = form.restrictedBrands.includes(brand);
                    return (
                      <button
                        type="button"
                        key={brand}
                        onClick={() =>
                          toggleRestrictionItem("restrictedBrands", brand)
                        }
                        className={`w-full flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm cursor-pointer ${
                          checked
                            ? "border-[#5b47fb] bg-[#5b47fb]/20 text-white"
                            : "border-white/10 bg-[#0f172e] text-slate-300"
                        }`}
                      >
                        <span>{brand}</span>
                        {checked && (
                          <FiCheck size={15} className="text-purple-400" />
                        )}
                      </button>
                    );
                  })}

              {form.restrictionType === "products" &&
                catalogProducts
                  .filter(
                    (p) =>
                      (p.name || "")
                        .toLowerCase()
                        .includes(restrictionSearch.toLowerCase()) ||
                      (p.productId || "")
                        .toLowerCase()
                        .includes(restrictionSearch.toLowerCase()),
                  )
                  .map((prod) => {
                    const checked = form.restrictedProducts.includes(prod._id);
                    return (
                      <button
                        type="button"
                        key={prod._id}
                        onClick={() =>
                          toggleRestrictionItem("restrictedProducts", prod._id)
                        }
                        className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs cursor-pointer ${
                          checked
                            ? "border-[#5b47fb] bg-[#5b47fb]/20 text-white"
                            : "border-white/10 bg-[#0f172e] text-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={prod.images?.[0]}
                            alt={prod.name}
                            className="h-9 w-9 rounded-lg object-cover bg-[#080f20]"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              {prod.name}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {prod.productId} &bull; {fmt(prod.price)}
                            </p>
                          </div>
                        </div>
                        {checked && (
                          <FiCheck
                            size={15}
                            className="shrink-0 text-purple-400"
                          />
                        )}
                      </button>
                    );
                  })}
            </div>

            <div className="flex justify-end border-t border-white/10 bg-[#101832] px-5 py-3">
              <button
                type="button"
                onClick={() => setRestrictionModalOpen(false)}
                className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Done ({restrictionCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCreateCouponPage;
