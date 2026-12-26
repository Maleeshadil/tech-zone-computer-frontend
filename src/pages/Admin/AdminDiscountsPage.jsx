import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiPercent,
  FiPlus,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiInbox,
  FiCheckCircle,
  FiClock,
  FiCalendar,
} from "react-icons/fi";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const formatShortDate = (dateValue) => {
  if (!dateValue) return "-";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const PriorityBadge = ({ priority }) => {
  const styles = {
    High: "text-amber-300",
    Medium: "text-orange-300",
    Normal: "text-sky-300",
    Low: "text-slate-300",
  };
  return (
    <span className={`text-xs font-semibold ${styles[priority] || "text-slate-300"}`}>
      {priority || "Normal"}
    </span>
  );
};

const StatusLabel = ({ status }) => {
  if (status === "Scheduled") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        Scheduled
      </span>
    );
  }
  if (status === "Expired") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        Expired
      </span>
    );
  }
  if (status === "Inactive") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/35 bg-slate-500/15 px-3 py-1 text-xs font-semibold text-slate-300">
        <span className="h-2 w-2 rounded-full bg-slate-400" />
        Inactive
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      Active
    </span>
  );
};

const ITEMS_PER_PAGE = 6;

const AdminDiscountsPage = () => {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    scheduled: 0,
    expired: 0,
    inactive: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: ITEMS_PER_PAGE,
    total: 0,
    totalPages: 1,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("all");
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    status: "all",
  });

  const [viewDiscount, setViewDiscount] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchDiscounts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/automatic-discounts/admin", {
        params: {
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          search: appliedFilters.search || undefined,
          status:
            appliedFilters.status !== "all" ? appliedFilters.status : undefined,
        },
      });
      setDiscounts(res.data?.data || []);
      if (res.data?.stats) setStats(res.data.stats);
      if (res.data?.pagination) setPagination(res.data.pagination);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load automatic discounts.",
      );
      setDiscounts([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, appliedFilters]);

  useEffect(() => {
    fetchDiscounts();
  }, [fetchDiscounts]);

  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    setAppliedFilters({
      search: searchInput.trim(),
      status: statusInput,
    });
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setStatusInput("all");
    setCurrentPage(1);
    setAppliedFilters({ search: "", status: "all" });
  };

  const handleStatCardClick = (statusFilter) => {
    setStatusInput(statusFilter);
    setCurrentPage(1);
    setAppliedFilters((prev) => ({ ...prev, status: statusFilter }));
  };

  const handleToggleStatus = async (discount) => {
    try {
      await api.patch(`/automatic-discounts/admin/${discount._id}/toggle`);
      toast.success(
        `Discount ${discount.isActive ? "deactivated" : "activated"}!`,
      );
      fetchDiscounts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to toggle discount status.",
      );
    }
  };

  const handleDeleteDiscount = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.delete(`/automatic-discounts/admin/${deleteTarget._id}`);
      toast.success("Automatic discount deleted successfully.");
      setDeleteTarget(null);
      fetchDiscounts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete discount.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = async () => {
    try {
      const res = await api.get("/automatic-discounts/admin", {
        params: {
          all: "true",
          search: appliedFilters.search || undefined,
          status:
            appliedFilters.status !== "all" ? appliedFilters.status : undefined,
        },
      });
      const rows = res.data?.data || [];
      if (rows.length === 0) {
        toast.error("No automatic discounts to export.");
        return;
      }

      const headers = [
        "Discount Name",
        "Discount Type",
        "Discount Value",
        "Applies To",
        "Min Purchase",
        "Max Discount",
        "Start Date",
        "End Date",
        "Priority",
        "Apply To Discounted Products",
        "Allow Stacking",
        "Conflict Strategy",
        "Status",
      ];
      const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const csv = [
        headers.join(","),
        ...rows.map((d) =>
          [
            esc(d.name),
            esc(d.discountType),
            esc(
              d.discountType === "percentage"
                ? `${d.discountValue}%`
                : fmt(d.discountValue),
            ),
            esc(d.appliesTo),
            esc(d.minimumPurchase),
            esc(d.maximumDiscount ?? "-"),
            esc(formatShortDate(d.startDate)),
            esc(formatShortDate(d.endDate)),
            esc(d.priority),
            esc(d.applyToDiscountedProducts ? "Yes" : "No"),
            esc(d.allowStacking ? "Yes" : "No"),
            esc(d.conflictStrategy),
            esc(d.displayStatus),
          ].join(","),
        ),
      ];

      const blob = new Blob([csv.join("\n")], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `techzone-automatic-discounts-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Automatic discounts exported successfully!");
    } catch {
      toast.error("Failed to export automatic discounts.");
    }
  };

  const hasActiveFilters =
    Boolean(appliedFilters.search) || appliedFilters.status !== "all";

  const startIndex =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const endIndex = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

  const getPageNumbers = () => {
    const totalPages = pagination.totalPages || 1;
    const safePage = pagination.page || 1;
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
      label: "Total Discounts",
      value: stats.total,
      sub: "All automatic rules",
      subColor: "text-emerald-400",
      filterStatus: "all",
      cardBg:
        "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30 hover:border-[#6c5ce7]/60",
      iconBg:
        "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
      stroke: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.16)",
      icon: <FiPercent size={20} className="text-white" />,
      path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
    },
    {
      key: "active",
      label: "Active Discounts",
      value: stats.active,
      sub: "Running now",
      subColor: "text-emerald-400",
      filterStatus: "Active",
      cardBg:
        "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30 hover:border-blue-400/60",
      iconBg:
        "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.16)",
      icon: <FiCheckCircle size={20} className="text-white" />,
      path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
    },
    {
      key: "scheduled",
      label: "Scheduled",
      value: stats.scheduled,
      sub: "Upcoming dates",
      subColor: "text-amber-400",
      filterStatus: "Scheduled",
      cardBg:
        "from-[#261a10]/90 via-[#141526] to-[#0b1123] border-amber-500/30 hover:border-amber-400/60",
      iconBg:
        "from-[#f59e0b] to-[#d97706] shadow-[0_0_24px_rgba(245,158,11,0.45)]",
      stroke: "#f59e0b",
      fill: "rgba(245, 158, 11, 0.16)",
      icon: <FiCalendar size={20} className="text-white" />,
      path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
    },
    {
      key: "expired",
      label: "Expired",
      value: stats.expired,
      sub: "Past end date",
      subColor: "text-rose-400",
      filterStatus: "Expired",
      cardBg:
        "from-[#0c2924]/90 via-[#0b1824] to-[#0b1123] border-emerald-500/30 hover:border-emerald-400/60",
      iconBg:
        "from-[#10b981] to-[#059669] shadow-[0_0_24px_rgba(16,185,129,0.45)]",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.16)",
      icon: <FiClock size={20} className="text-white" />,
      path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
    },
  ];

  if (loading && discounts.length === 0 && !hasActiveFilters) {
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
                Automatic Discounts
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                Set up and manage automatic discount rules for your store
              </p>
            </div>
          </div>

          <Link
            to="/admin/promotions/discounts/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition self-start sm:self-auto"
          >
            <FiPlus size={17} />
            Create Discount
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.8fr)_200px_auto_auto] gap-3 items-center">
          <div className="relative">
            <FiSearch
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search discounts by name, target or priority..."
              className="w-full rounded-xl border border-white/10 bg-[#080f20] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#5b47fb] focus:outline-none"
            />
          </div>

          <select
            value={statusInput}
            onChange={(e) => setStatusInput(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Status
            </option>
            <option value="Active" className="bg-[#080f20]">
              Active
            </option>
            <option value="Scheduled" className="bg-[#080f20]">
              Scheduled
            </option>
            <option value="Expired" className="bg-[#080f20]">
              Expired
            </option>
            <option value="Inactive" className="bg-[#080f20]">
              Inactive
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

      {/* Existing Automatic Discounts Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-left">
            <thead>
              <tr className="border-b border-white/10 bg-[#0e162c] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-4 px-5 w-12">#</th>
                <th className="py-4 px-4">Discount Name</th>
                <th className="py-4 px-4">Discount Type</th>
                <th className="py-4 px-4">Discount Value</th>
                <th className="py-4 px-4">Applies To</th>
                <th className="py-4 px-4">Min Purchase</th>
                <th className="py-4 px-4">Max Discount</th>
                <th className="py-4 px-4">Start Date</th>
                <th className="py-4 px-4">End Date</th>
                <th className="py-4 px-4">Priority</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={12} className="py-16 text-center">
                    <div className="flex justify-center">
                      <ThreeDotsAnimation />
                    </div>
                  </td>
                </tr>
              ) : discounts.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <FiInbox size={36} className="text-slate-500" />
                      <p className="text-base font-semibold text-white">
                        No Automatic Discounts Found
                      </p>
                      <p className="text-xs text-slate-400">
                        {hasActiveFilters
                          ? "Try adjusting your search or filter criteria."
                          : "There are currently no automatic discount rules."}
                      </p>
                      {!hasActiveFilters && (
                        <Link
                          to="/admin/promotions/discounts/create"
                          className="mt-1 rounded-xl bg-[#5b47fb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4c38ec]"
                        >
                          Create First Discount
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                discounts.map((d, idx) => {
                  const rowNum =
                    (pagination.page - 1) * pagination.limit + idx + 1;
                  return (
                    <tr
                      key={d._id}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-3.5 px-5 text-slate-400">{rowNum}</td>
                      <td className="py-3.5 px-4 font-semibold text-white whitespace-nowrap">
                        {d.name}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {d.discountType === "percentage" ? (
                          <span className="inline-flex items-center rounded-lg border border-purple-500/35 bg-purple-500/15 px-2.5 py-1 text-xs font-medium text-purple-300">
                            Percentage
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-lg border border-blue-500/35 bg-blue-500/15 px-2.5 py-1 text-xs font-medium text-blue-300">
                            Fixed
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-white whitespace-nowrap">
                        {d.discountType === "percentage"
                          ? `${d.discountValue}%`
                          : fmt(d.discountValue)}
                      </td>
                      <td className="py-3.5 px-4 capitalize text-slate-300 whitespace-nowrap">
                        {d.appliesTo}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {fmt(d.minimumPurchase)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {d.maximumDiscount ? fmt(d.maximumDiscount) : "-"}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {formatShortDate(d.startDate)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {formatShortDate(d.endDate)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <PriorityBadge priority={d.priority} />
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusLabel status={d.displayStatus} />
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View discount"
                            onClick={() => setViewDiscount(d)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white cursor-pointer"
                          >
                            <FiEye size={14} />
                          </button>
                          <Link
                            to={`/admin/promotions/discounts/edit/${d._id}`}
                            title="Edit discount"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-blue-500/50 hover:text-blue-300"
                          >
                            <FiEdit2 size={14} />
                          </Link>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={d.isActive}
                            title="Toggle status"
                            onClick={() => handleToggleStatus(d)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                              d.isActive ? "bg-[#6d28d9]" : "bg-slate-700"
                            }`}
                          >
                            <span
                              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                                d.isActive ? "translate-x-4" : "translate-x-1"
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            title="Delete discount"
                            onClick={() => setDeleteTarget(d)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-rose-500/50 hover:text-rose-400 cursor-pointer"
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
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-slate-400">
          {pagination.total === 0
            ? "Showing 0 discounts"
            : `Showing ${startIndex} to ${endIndex} of ${pagination.total} discounts`}
        </p>

        {pagination.totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/50 disabled:opacity-40 cursor-pointer"
            >
              <FiChevronLeft size={16} />
            </button>

            {getPageNumbers().map((num, idx) =>
              num === "..." ? (
                <span key={`dots-${idx}`} className="px-2 text-slate-500">
                  ...
                </span>
              ) : (
                <button
                  type="button"
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  className={`flex h-9 min-w-[36px] items-center justify-center rounded-lg border px-2.5 text-xs font-semibold cursor-pointer ${
                    currentPage === num
                      ? "border-[#6d28d9] bg-[#5b47fb] text-white"
                      : "border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/40"
                  }`}
                >
                  {num}
                </button>
              ),
            )}

            <button
              type="button"
              disabled={currentPage >= pagination.totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/50 disabled:opacity-40 cursor-pointer"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* View Discount Modal */}
      {viewDiscount && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setViewDiscount(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <div>
                <h3 className="text-base font-bold">{viewDiscount.name}</h3>
                <p className="text-xs text-purple-300 capitalize mt-0.5">
                  Applies to: {viewDiscount.appliesTo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewDiscount(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>
            <div className="p-5 space-y-2.5 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <StatusLabel status={viewDiscount.displayStatus} />
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Discount</span>
                <span className="font-semibold text-white">
                  {viewDiscount.discountType === "percentage"
                    ? `${viewDiscount.discountValue}%`
                    : fmt(viewDiscount.discountValue)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Minimum Purchase</span>
                <span className="text-white">
                  {fmt(viewDiscount.minimumPurchase)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Max Discount</span>
                <span className="text-white">
                  {viewDiscount.maximumDiscount
                    ? fmt(viewDiscount.maximumDiscount)
                    : "No cap"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Active Date Range</span>
                <span className="text-white">
                  {formatShortDate(viewDiscount.startDate)} –{" "}
                  {formatShortDate(viewDiscount.endDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Priority</span>
                <PriorityBadge priority={viewDiscount.priority} />
              </div>
              <div className="border-t border-white/10 pt-2.5 mt-2.5 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">
                    Apply on Discounted Products
                  </span>
                  <span className="text-white font-semibold">
                    {viewDiscount.applyToDiscountedProducts
                      ? "Allowed"
                      : "Skipped"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Stacking</span>
                  <span className="text-white font-semibold">
                    {viewDiscount.allowStacking
                      ? "Stackable"
                      : "Exclusive (Single)"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Conflict Resolution</span>
                  <span className="text-white font-semibold">
                    {viewDiscount.conflictStrategy === "priority"
                      ? "Configured Priority"
                      : "Highest Discount"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1224] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-white mb-2">
              Delete Automatic Discount
            </h3>
            <p className="text-sm text-slate-300">
              Delete{" "}
              <strong className="text-purple-300">{deleteTarget.name}</strong>?
              This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteDiscount}
                className="rounded-xl bg-rose-600 hover:bg-rose-700 px-5 py-2 text-xs font-semibold text-white cursor-pointer"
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

export default AdminDiscountsPage;
