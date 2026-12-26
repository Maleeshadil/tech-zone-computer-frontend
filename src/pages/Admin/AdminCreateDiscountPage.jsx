import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiPercent,
  FiSave,
  FiList,
  FiSettings,
  FiX,
  FiCheck,
  FiTag,
  FiShield,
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
  discountType: "percentage",
  discountValue: "",
  appliesTo: "products",
  selectedProducts: [],
  selectedCategories: [],
  minimumPurchase: "",
  maximumDiscount: "",
  startDate: "",
  endDate: "",
  priority: "Normal",
  isActive: true,
  applyToDiscountedProducts: false,
  allowStacking: false,
  conflictStrategy: "highest_discount",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#5b47fb] focus:outline-none transition-colors";
const labelClass = "block text-xs font-semibold text-slate-300 mb-1.5";

const AdminCreateDiscountPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [loadingDiscount, setLoadingDiscount] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);

  const [catalogProducts, setCatalogProducts] = useState([]);
  const [selectorModalOpen, setSelectorModalOpen] = useState(false);
  const [selectorSearch, setSelectorSearch] = useState("");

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
    const fetchDiscount = async () => {
      try {
        setLoadingDiscount(true);
        const res = await api.get(`/automatic-discounts/admin/${id}`);
        const d = res.data?.data;
        if (!d) {
          toast.error("Automatic discount not found");
          navigate("/admin/promotions/discounts");
          return;
        }
        setForm({
          name: d.name || "",
          discountType: d.discountType || "percentage",
          discountValue: String(d.discountValue ?? ""),
          appliesTo: d.appliesTo || "products",
          selectedProducts: d.selectedProducts || [],
          selectedCategories: d.selectedCategories || [],
          minimumPurchase: String(d.minimumPurchase ?? ""),
          maximumDiscount:
            d.maximumDiscount !== null && d.maximumDiscount !== undefined
              ? String(d.maximumDiscount)
              : "",
          startDate: toDateInput(d.startDate),
          endDate: toDateInput(d.endDate),
          priority: d.priority || "Normal",
          isActive: Boolean(d.isActive),
          applyToDiscountedProducts: Boolean(d.applyToDiscountedProducts),
          allowStacking: Boolean(d.allowStacking),
          conflictStrategy: d.conflictStrategy || "highest_discount",
        });
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load automatic discount.",
        );
        navigate("/admin/promotions/discounts");
      } finally {
        setLoadingDiscount(false);
      }
    };
    fetchDiscount();
  }, [id, navigate]);

  const availableCategories = Array.from(
    new Set(catalogProducts.map((p) => p.category).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b));

  const toggleSelection = (field, value) => {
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

  const selectedCount =
    form.appliesTo === "products"
      ? form.selectedProducts.length
      : form.appliesTo === "categories"
      ? form.selectedCategories.length
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim()) {
      toast.error("Please enter a discount name");
      return;
    }
    if (!form.discountValue || Number(form.discountValue) <= 0) {
      toast.error("Please enter a valid discount value");
      return;
    }
    if (!form.startDate || !form.endDate) {
      toast.error("Please select start date and end date");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...form,
        name: form.name.trim(),
        discountValue: Number(form.discountValue),
        minimumPurchase: Number(form.minimumPurchase || 0),
        maximumDiscount:
          form.maximumDiscount !== "" ? Number(form.maximumDiscount) : null,
      };

      if (isEditing) {
        await api.put(`/automatic-discounts/admin/${id}`, payload);
        toast.success("Automatic discount updated successfully!");
      } else {
        await api.post("/automatic-discounts/admin", payload);
        toast.success("Automatic discount created successfully!");
      }

      navigate("/admin/promotions/discounts");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to save automatic discount.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingDiscount) {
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
              <FiPercent size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                {isEditing
                  ? "Edit Automatic Discount"
                  : "Create Automatic Discount"}
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                Set up automatic discounts for your store
              </p>
            </div>
          </div>

          <Link
            to="/admin/promotions/discounts"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition self-start sm:self-auto"
          >
            <FiList size={17} />
            View All Discounts
          </Link>
        </div>
      </div>

      {/* Discount Configuration Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-6"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
            <FiSettings size={16} />
          </div>
          <h2 className="text-base font-bold text-white">
            Discount Configuration
          </h2>
        </div>

        {/* 4-column layout matching uploaded design */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {/* Col 1 */}
          <div className="space-y-4">
            <div>
              <label className={labelClass}>
                Discount Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Summer Sale 20% Off"
                className={inputClass}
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
                Applies To <span className="text-rose-400">*</span>
              </label>
              <select
                value={form.appliesTo}
                onChange={(e) =>
                  setForm({ ...form, appliesTo: e.target.value })
                }
                className={inputClass}
              >
                <option value="products" className="bg-[#080f20]">
                  Products
                </option>
                <option value="categories" className="bg-[#080f20]">
                  Categories
                </option>
                <option value="orders" className="bg-[#080f20]">
                  Orders
                </option>
                <option value="customers" className="bg-[#080f20]">
                  Customers
                </option>
              </select>
              {(form.appliesTo === "products" ||
                form.appliesTo === "categories") && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectorSearch("");
                    setSelectorModalOpen(true);
                  }}
                  className="mt-2 w-full flex items-center justify-center gap-1.5 rounded-lg border border-[#5b47fb]/40 bg-[#121a36] px-3 py-1.5 text-xs font-medium text-purple-200 hover:border-[#6d28d9] cursor-pointer"
                >
                  <FiTag size={12} />
                  {selectedCount > 0
                    ? `Selected (${selectedCount}) — Edit`
                    : `All ${form.appliesTo} (Optional: Pick specific)`}
                </button>
              )}
            </div>

            <div>
              <label className={labelClass}>
                Minimum Purchase <span className="text-rose-400">*</span>
              </label>
              <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#080f20] focus-within:border-[#5b47fb]">
                <span className="flex items-center border-r border-white/10 bg-[#0f172e] px-3 text-xs font-semibold text-slate-300">
                  Rs.
                </span>
                <input
                  type="number"
                  min="0"
                  value={form.minimumPurchase}
                  onChange={(e) =>
                    setForm({ ...form, minimumPurchase: e.target.value })
                  }
                  placeholder="e.g. 1,000"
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
                  placeholder="e.g. 5,000"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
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
                End Date <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className={`${inputClass} [color-scheme:dark]`}
              />
            </div>

            <div>
              <label className={labelClass}>
                Priority <span className="text-rose-400">*</span>
              </label>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
                className={inputClass}
              >
                <option value="High" className="bg-[#080f20]">
                  High
                </option>
                <option value="Medium" className="bg-[#080f20]">
                  Medium
                </option>
                <option value="Normal" className="bg-[#080f20]">
                  Normal
                </option>
                <option value="Low" className="bg-[#080f20]">
                  Low
                </option>
              </select>
            </div>
          </div>

          {/* Col 4: Status + Automatic Discounts Promo Card */}
          <div className="flex flex-col justify-between gap-4">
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

            <div className="flex-1 rounded-2xl border border-[#5b47fb]/30 bg-gradient-to-br from-[#14153c] via-[#0e1530] to-[#080f20] p-5 flex flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6d28d9] to-[#4f46e5] shadow-[0_0_25px_rgba(109,40,217,0.6)] mb-3">
                <FiPercent size={26} className="text-white" />
              </div>
              <p className="text-sm font-bold text-white">Automatic Discounts</p>
              <p className="text-xs text-slate-400 mt-1">
                Drive more sales with smart discount rules!
              </p>
            </div>
          </div>
        </div>

        {/* Business Rules Configuration */}
        <div className="rounded-xl border border-white/10 bg-[#080f20]/70 p-4 md:p-5 space-y-4">
          <div className="flex items-center gap-2">
            <FiShield size={15} className="text-purple-400" />
            <h3 className="text-sm font-bold text-white">
              Discount Business Rules
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Rule 2: Already discounted products */}
            <div className="rounded-xl border border-white/10 bg-[#0b1224] p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  Already Discounted Products
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Allow applying this discount if the product already has a sale
                  price.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.applyToDiscountedProducts}
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    applyToDiscountedProducts: !prev.applyToDiscountedProducts,
                  }))
                }
                className="inline-flex items-center gap-3 cursor-pointer"
              >
                <span
                  className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors ${
                    form.applyToDiscountedProducts
                      ? "bg-[#6d28d9]"
                      : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      form.applyToDiscountedProducts
                        ? "translate-x-5"
                        : "translate-x-1"
                    }`}
                  />
                </span>
                <span className="text-xs font-medium text-slate-200">
                  {form.applyToDiscountedProducts
                    ? "Allow on discounted products"
                    : "Skip already-discounted"}
                </span>
              </button>
            </div>

            {/* Rule 3: Multiple automatic discounts / Stacking */}
            <div className="rounded-xl border border-white/10 bg-[#0b1224] p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  Multiple Automatic Discounts
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Configure whether this discount can stack with other automatic
                  discounts.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.allowStacking}
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    allowStacking: !prev.allowStacking,
                  }))
                }
                className="inline-flex items-center gap-3 cursor-pointer"
              >
                <span
                  className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors ${
                    form.allowStacking ? "bg-[#6d28d9]" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      form.allowStacking ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </span>
                <span className="text-xs font-medium text-slate-200">
                  {form.allowStacking
                    ? "Stackable with others"
                    : "Exclusive (No stacking)"}
                </span>
              </button>
            </div>

            {/* Rule 4: Conflict Resolution */}
            <div className="rounded-xl border border-white/10 bg-[#0b1224] p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  Conflict Resolution Rule
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  When multiple discounts apply to the same product, choose
                  which wins.
                </p>
              </div>
              <select
                value={form.conflictStrategy}
                onChange={(e) =>
                  setForm({ ...form, conflictStrategy: e.target.value })
                }
                className="w-full rounded-lg border border-white/10 bg-[#080f20] px-3 py-2 text-xs text-white focus:border-[#5b47fb] focus:outline-none"
              >
                <option value="highest_discount" className="bg-[#080f20]">
                  Highest Discount Amount
                </option>
                <option value="priority" className="bg-[#080f20]">
                  Configured Priority Order
                </option>
              </select>
            </div>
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
              ? "Updating Discount..."
              : "Creating Discount..."
            : isEditing
            ? "Update Discount"
            : "Create Discount"}
        </button>
      </form>

      {/* Product / Category Selector Modal */}
      {selectorModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectorModalOpen(false)}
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
                {form.appliesTo === "categories" ? "Categories" : "Products"}
              </h3>
              <button
                type="button"
                onClick={() => setSelectorModalOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-4 border-b border-white/10">
              <input
                type="text"
                value={selectorSearch}
                onChange={(e) => setSelectorSearch(e.target.value)}
                placeholder="Search..."
                className={inputClass}
              />
            </div>

            <div className="flex-1 overflow-y-auto dark-scrollbar p-4 space-y-2">
              {form.appliesTo === "categories" &&
                availableCategories
                  .filter((c) =>
                    c.toLowerCase().includes(selectorSearch.toLowerCase()),
                  )
                  .map((cat) => {
                    const checked = form.selectedCategories.includes(cat);
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() =>
                          toggleSelection("selectedCategories", cat)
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

              {form.appliesTo === "products" &&
                catalogProducts
                  .filter(
                    (p) =>
                      (p.name || "")
                        .toLowerCase()
                        .includes(selectorSearch.toLowerCase()) ||
                      (p.productId || "")
                        .toLowerCase()
                        .includes(selectorSearch.toLowerCase()),
                  )
                  .map((prod) => {
                    const checked = form.selectedProducts.includes(prod._id);
                    return (
                      <button
                        type="button"
                        key={prod._id}
                        onClick={() =>
                          toggleSelection("selectedProducts", prod._id)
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
                onClick={() => setSelectorModalOpen(false)}
                className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Done ({selectedCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCreateDiscountPage;
