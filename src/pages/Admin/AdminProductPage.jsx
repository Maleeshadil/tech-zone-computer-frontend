import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiShoppingBag,
  FiEye,
  FiAlertTriangle,
  FiBox,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiInbox,
  FiTag,
  FiCpu,
  FiHardDrive,
  FiMonitor,
} from "react-icons/fi";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const getProductStatus = (product) => {
  if (!product.isAvailable || Number(product.stock || 0) <= 0) {
    return "Out of Stock";
  }
  if (Number(product.stock || 0) <= 10) {
    return "Low Stock";
  }
  return "In Stock";
};

const getCategoryBadgeStyle = (category = "") => {
  const cat = category.toLowerCase();
  if (cat.includes("graphic") || cat.includes("gpu")) {
    return {
      cls: "border-purple-500/35 bg-purple-500/15 text-purple-300",
      icon: <FiMonitor size={12} />,
    };
  }
  if (cat.includes("processor") || cat.includes("cpu")) {
    return {
      cls: "border-blue-500/35 bg-blue-500/15 text-blue-300",
      icon: <FiCpu size={12} />,
    };
  }
  if (cat.includes("ram") || cat.includes("memory")) {
    return {
      cls: "border-emerald-500/35 bg-emerald-500/15 text-emerald-300",
      icon: <FiCpu size={12} />,
    };
  }
  if (cat.includes("storage") || cat.includes("ssd") || cat.includes("hdd")) {
    return {
      cls: "border-amber-500/35 bg-amber-500/15 text-amber-300",
      icon: <FiHardDrive size={12} />,
    };
  }
  if (cat.includes("power") || cat.includes("psu")) {
    return {
      cls: "border-sky-500/35 bg-sky-500/15 text-sky-300",
      icon: <FiBox size={12} />,
    };
  }
  return {
    cls: "border-indigo-500/35 bg-indigo-500/15 text-indigo-300",
    icon: <FiTag size={12} />,
  };
};

const StatusPill = ({ status }) => {
  if (status === "Out of Stock") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        Out of Stock
      </span>
    );
  }
  if (status === "Low Stock") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
        <FiAlertTriangle size={12} className="text-amber-400" />
        Low Stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      In Stock
    </span>
  );
};

const ITEMS_PER_PAGE = 6;

const AdminProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Draft & applied filters
  const [searchInput, setSearchInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("all");
  const [statusInput, setStatusInput] = useState("all");
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    category: "all",
    status: "all",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Modals
  const [viewProduct, setViewProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await api.get("/admin/products", {
          params: { all: "true" },
        });
        setProducts(response.data?.data || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Failed to fetch products. Please try again later.",
        );
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const stats = useMemo(() => {
    let inStock = 0;
    let lowStock = 0;
    let outOfStock = 0;

    for (const p of products) {
      const st = getProductStatus(p);
      if (st === "In Stock") inStock += 1;
      else if (st === "Low Stock") lowStock += 1;
      else outOfStock += 1;
    }

    return {
      total: products.length,
      inStock,
      lowStock,
      outOfStock,
    };
  }, [products]);

  const categoryOptions = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = appliedFilters.search.trim().toLowerCase();
    return products.filter((p) => {
      if (
        appliedFilters.category !== "all" &&
        p.category !== appliedFilters.category
      ) {
        return false;
      }
      if (
        appliedFilters.status !== "all" &&
        getProductStatus(p) !== appliedFilters.status
      ) {
        return false;
      }
      if (!q) return true;
      return (
        (p.name || "").toLowerCase().includes(q) ||
        (p.productId || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        (p.model || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q)
      );
    });
  }, [products, appliedFilters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    setAppliedFilters({
      search: searchInput.trim(),
      category: categoryInput,
      status: statusInput,
    });
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setCategoryInput("all");
    setStatusInput("all");
    setCurrentPage(1);
    setAppliedFilters({ search: "", category: "all", status: "all" });
  };

  const handleStatCardClick = (statusFilter) => {
    setStatusInput(statusFilter);
    setCurrentPage(1);
    setAppliedFilters((prev) => ({ ...prev, status: statusFilter }));
  };

  const handleExportCsv = () => {
    if (filteredProducts.length === 0) {
      toast.error("No products to export.");
      return;
    }
    const headers = [
      "Product ID",
      "Name",
      "Category",
      "Brand",
      "Model",
      "Price",
      "Labelled Price",
      "Stock",
      "Status",
    ];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const lines = [
      headers.join(","),
      ...filteredProducts.map((p) =>
        [
          escapeCsv(p.productId),
          escapeCsv(p.name),
          escapeCsv(p.category),
          escapeCsv(p.brand || "-"),
          escapeCsv(p.model || "-"),
          escapeCsv(p.price),
          escapeCsv(p.labelledPrice),
          escapeCsv(p.stock),
          escapeCsv(getProductStatus(p)),
        ].join(","),
      ),
    ];

    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `techzone-products-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Products exported successfully!");
  };

  const handleDeleteProduct = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.delete(`/admin/products/${deleteTarget.productId}`);
      setProducts((prev) =>
        prev.filter((p) => p.productId !== deleteTarget.productId),
      );
      toast.success("Product deleted successfully.");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete product.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const hasActiveFilters =
    appliedFilters.search ||
    appliedFilters.category !== "all" ||
    appliedFilters.status !== "all";

  const startIndex =
    filteredProducts.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(
    safePage * ITEMS_PER_PAGE,
    filteredProducts.length,
  );

  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = [1];
    if (safePage > 3) pages.push("...");
    for (
      let i = Math.max(2, safePage - 1);
      i <= Math.min(totalPages - 1, safePage + 1);
      i += 1
    ) {
      pages.push(i);
    }
    if (safePage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  const statCards = [
    {
      key: "total",
      label: "Total Products",
      value: stats.total,
      sub: "All catalog",
      subColor: "text-emerald-400",
      filterStatus: "all",
      cardBg:
        "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30 hover:border-[#6c5ce7]/60",
      iconBg: "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
      stroke: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.16)",
      icon: <FiShoppingBag size={20} className="text-white" />,
      path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
    },
    {
      key: "inStock",
      label: "In Stock",
      value: stats.inStock,
      sub: "Healthy stock",
      subColor: "text-emerald-400",
      filterStatus: "In Stock",
      cardBg:
        "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30 hover:border-blue-400/60",
      iconBg: "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.16)",
      icon: <FiEye size={20} className="text-white" />,
      path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
    },
    {
      key: "lowStock",
      label: "Low Stock",
      value: stats.lowStock,
      sub: "≤ 10 left",
      subColor: "text-amber-400",
      filterStatus: "Low Stock",
      cardBg:
        "from-[#261a10]/90 via-[#141526] to-[#0b1123] border-amber-500/30 hover:border-amber-400/60",
      iconBg: "from-[#f59e0b] to-[#d97706] shadow-[0_0_24px_rgba(245,158,11,0.45)]",
      stroke: "#f59e0b",
      fill: "rgba(245, 158, 11, 0.16)",
      icon: <FiAlertTriangle size={20} className="text-white" />,
      path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
    },
    {
      key: "outOfStock",
      label: "Out of Stock",
      value: stats.outOfStock,
      sub: "Needs restock",
      subColor: "text-rose-400",
      filterStatus: "Out of Stock",
      cardBg:
        "from-[#0c2924]/90 via-[#0b1824] to-[#0b1123] border-emerald-500/30 hover:border-emerald-400/60",
      iconBg: "from-[#10b981] to-[#059669] shadow-[0_0_24px_rgba(16,185,129,0.45)]",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.16)",
      icon: <FiBox size={20} className="text-white" />,
      path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
    },
  ];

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
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6d28d9] to-[#4f46e5] shadow-[0_0_20px_rgba(109,40,217,0.45)]">
              <FiBox size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                Products
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                Manage your products and inventory
              </p>
            </div>
          </div>

          <Link
            to="/admin/add-product"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition self-start sm:self-auto"
          >
            <FiPlus size={17} />
            Add Product
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const isSelected = appliedFilters.status === card.filterStatus;
          return (
            <button
              type="button"
              key={card.key}
              onClick={() => handleStatCardClick(card.filterStatus)}
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 text-left transition-all duration-300 cursor-pointer ${
                card.cardBg
              } ${isSelected ? "ring-1 ring-[#6c5ce7]/60" : ""}`}
            >
              <div className="relative z-10 flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${card.iconBg}`}
                >
                  {card.icon}
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-300">
                    {card.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-white leading-none">
                    {card.value}
                  </p>
                  <p className={`mt-1.5 text-xs font-semibold ${card.subColor}`}>
                    {card.sub}
                  </p>
                </div>
              </div>

              <svg
                viewBox="0 0 140 38"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-11 w-36 opacity-80"
              >
                <path d={`${card.path} L140,38 L0,38 Z`} fill={card.fill} />
                <path
                  d={card.path}
                  fill="none"
                  stroke={card.stroke}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={handleApplyFilters}
        className="rounded-2xl border border-white/10 bg-[#0b1224] p-3.5 shadow-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.8fr)_180px_170px_auto_auto] gap-3 items-center">
          <div className="relative">
            <FiSearch
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products by name..."
              className="w-full rounded-xl border border-white/10 bg-[#080f20] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#5b47fb] focus:outline-none"
            />
          </div>

          <select
            value={categoryInput}
            onChange={(e) => setCategoryInput(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Categories
            </option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat} className="bg-[#080f20]">
                {cat}
              </option>
            ))}
          </select>

          <select
            value={statusInput}
            onChange={(e) => setStatusInput(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Status
            </option>
            <option value="In Stock" className="bg-[#080f20]">
              In Stock
            </option>
            <option value="Low Stock" className="bg-[#080f20]">
              Low Stock
            </option>
            <option value="Out of Stock" className="bg-[#080f20]">
              Out of Stock
            </option>
          </select>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 xl:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-4px_rgba(91,71,251,0.55)] transition cursor-pointer"
            >
              <FiFilter size={15} />
              Filter
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#080f20] px-3 py-2.5 text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#080f20] hover:border-purple-500/40 px-4 py-2.5 text-sm font-medium text-slate-200 transition cursor-pointer"
          >
            <FiDownload size={15} />
            Export
          </button>
        </div>
      </form>

      {/* Products Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead>
              <tr className="border-b border-white/10 bg-[#0e162c] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-4 px-5 w-12">#</th>
                <th className="py-4 px-4">Product</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Price</th>
                <th className="py-4 px-4">Stock</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <FiInbox size={36} className="text-slate-500" />
                      <p className="text-base font-semibold text-white">
                        No Products Found
                      </p>
                      <p className="text-xs text-slate-400">
                        {hasActiveFilters
                          ? "Try adjusting your search or filter criteria."
                          : "There are currently no products in your inventory."}
                      </p>
                      {!hasActiveFilters && (
                        <Link
                          to="/admin/add-product"
                          className="mt-1 rounded-xl bg-[#5b47fb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4c38ec]"
                        >
                          Add First Product
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((product, index) => {
                  const rowNum =
                    (safePage - 1) * ITEMS_PER_PAGE + index + 1;
                  const status = getProductStatus(product);
                  const catBadge = getCategoryBadgeStyle(product.category);
                  const stockColor =
                    status === "Out of Stock"
                      ? "text-rose-400"
                      : status === "Low Stock"
                      ? "text-amber-400"
                      : "text-emerald-400";

                  return (
                    <tr
                      key={product._id}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-3.5 px-5 text-slate-400">{rowNum}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080f20] p-1">
                            <img
                              src={
                                product.images?.[0] ||
                                "/images/default-product-01.png"
                              }
                              alt={product.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-white truncate max-w-[260px]">
                              {product.name}
                            </p>
                            <p className="text-xs text-slate-400 mt-0.5 truncate max-w-[260px]">
                              {[product.brand, product.model, product.productId]
                                .filter(Boolean)
                                .join(" • ")}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${catBadge.cls}`}
                        >
                          {catBadge.icon}
                          {product.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-white whitespace-nowrap">
                        {fmt(product.price)}
                      </td>
                      <td
                        className={`py-3.5 px-4 font-bold whitespace-nowrap ${stockColor}`}
                      >
                        {product.stock}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusPill status={status} />
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View product"
                            aria-label={`View ${product.name}`}
                            onClick={() => setViewProduct(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white transition cursor-pointer"
                          >
                            <FiEye size={15} />
                          </button>

                          <Link
                            to={`/admin/edit-product/${product.productId}`}
                            title="Edit product"
                            aria-label={`Edit ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-blue-500/50 hover:text-blue-300 transition"
                          >
                            <FiEdit2 size={14} />
                          </Link>

                          <button
                            type="button"
                            title="Delete product"
                            aria-label={`Delete ${product.name}`}
                            onClick={() => setDeleteTarget(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-rose-500/50 hover:text-rose-400 transition cursor-pointer"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        <p className="text-xs sm:text-sm text-slate-400">
          {filteredProducts.length === 0
            ? "Showing 0 products"
            : `Showing ${startIndex} to ${endIndex} of ${filteredProducts.length} products`}
        </p>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              <FiChevronLeft size={16} />
            </button>

            {getPageNumbers().map((num, idx) =>
              num === "..." ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-2 text-sm text-slate-500"
                >
                  ...
                </span>
              ) : (
                <button
                  type="button"
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  className={`flex h-9 min-w-[36px] items-center justify-center rounded-lg border px-2 text-xs font-semibold transition cursor-pointer ${
                    safePage === num
                      ? "border-[#6d28d9] bg-[#5b47fb] text-white shadow-[0_0_15px_rgba(91,71,251,0.5)]"
                      : "border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/40"
                  }`}
                >
                  {num}
                </button>
              ),
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      {viewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setViewProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={viewProduct.name}
            className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-white">
                  {viewProduct.name}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {viewProduct.productId} &bull; {viewProduct.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewProduct(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto dark-scrollbar p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-5">
                <div className="flex h-44 items-center justify-center rounded-xl border border-white/10 bg-[#080f20] p-3">
                  <img
                    src={
                      viewProduct.images?.[0] || "/images/default-product-01.png"
                    }
                    alt={viewProduct.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <StatusPill status={getProductStatus(viewProduct)} />
                    <span className="text-xs text-slate-400">
                      Stock: <strong className="text-white">{viewProduct.stock}</strong>
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold text-purple-400">
                      {fmt(viewProduct.price)}
                    </span>
                    {viewProduct.labelledPrice > viewProduct.price && (
                      <span className="text-xs text-slate-400 line-through">
                        {fmt(viewProduct.labelledPrice)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300">
                    <span className="text-slate-400">Brand:</span>{" "}
                    {viewProduct.brand || "-"} &nbsp;|&nbsp;{" "}
                    <span className="text-slate-400">Model:</span>{" "}
                    {viewProduct.model || "-"}
                  </p>
                  {viewProduct.description && (
                    <p className="text-xs text-slate-300 leading-relaxed pt-1">
                      {viewProduct.description}
                    </p>
                  )}
                </div>
              </div>

              {viewProduct.specifications?.length > 0 && (
                <div className="rounded-xl border border-white/10 bg-[#0f172e] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Specifications
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {viewProduct.specifications.map((spec, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-[#080f20] px-3 py-2"
                      >
                        <span className="text-slate-400">{spec.name}</span>
                        <span className="font-semibold text-white">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 bg-[#101832] px-6 py-3.5">
              <button
                type="button"
                onClick={() => setViewProduct(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <Link
                to={`/admin/edit-product/${viewProduct.productId}`}
                className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white"
              >
                Edit Product
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirm delete product"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1224] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 border border-rose-500/30">
                <FiTrash2 size={18} />
              </div>
              <h3 className="text-base font-bold text-white">Delete Product</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Are you sure you want to delete{" "}
              <strong className="text-white">{deleteTarget.name}</strong> (
              {deleteTarget.productId})? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteProduct}
                className="rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-2 text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductPage;
