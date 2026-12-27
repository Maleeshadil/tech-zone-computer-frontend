import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import {
  FiStar,
  FiThumbsUp,
  FiThumbsDown,
  FiCornerUpLeft,
  FiBarChart2,
  FiSearch,
  FiFilter,
  FiEye,
  FiTrash2,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiInbox,
  FiCheck,
  FiClock,
  FiShoppingBag,
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";

const formatShortDate = (dateValue) => {
  if (!dateValue) return "-";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getCustomerName = (user) => {
  const full = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
  return full || "Customer";
};

const getInitials = (user) => {
  const f = user?.firstName?.[0] || "";
  const l = user?.lastName?.[0] || "";
  return (f + l).toUpperCase() || "CU";
};

const StatusPill = ({ status }) => {
  if (status === "Approved") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[#050a16]">
          <FiCheck size={9} strokeWidth={3} />
        </span>
        Approved
      </span>
    );
  }
  if (status === "Rejected") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500 text-white">
          <FiX size={9} strokeWidth={3} />
        </span>
        Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/35 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300">
      <FiClock size={12} className="text-blue-400" />
      Pending
    </span>
  );
};

const ITEMS_PER_PAGE = 5;

const AdminReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    positivePct: 0,
    negativePct: 0,
    respondedPct: 0,
    productCount: 0,
    storeCount: 0,
    approvedCount: 0,
    pendingCount: 0,
    rejectedCount: 0,
    ratingBreakdown: [5, 4, 3, 2, 1].map((rating) => ({
      rating,
      count: 0,
      percentage: 0,
    })),
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: ITEMS_PER_PAGE,
    total: 0,
    totalPages: 1,
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Draft & applied filters
  const [searchInput, setSearchInput] = useState("");
  const [typeInput, setTypeInput] = useState("all");
  const [ratingInput, setRatingInput] = useState("all");
  const [statusInput, setStatusInput] = useState("all");
  const [fromDateInput, setFromDateInput] = useState("");
  const [toDateInput, setToDateInput] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    reviewType: "all",
    rating: "all",
    status: "all",
    fromDate: "",
    toDate: "",
  });

  // Modals
  const [viewReview, setViewReview] = useState(null);
  const [replyTarget, setReplyTarget] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [savingReply, setSavingReply] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/reviews/admin", {
        params: {
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          search: appliedFilters.search || undefined,
          reviewType:
            appliedFilters.reviewType !== "all"
              ? appliedFilters.reviewType
              : undefined,
          rating:
            appliedFilters.rating !== "all" ? appliedFilters.rating : undefined,
          status:
            appliedFilters.status !== "all" ? appliedFilters.status : undefined,
          fromDate: appliedFilters.fromDate || undefined,
          toDate: appliedFilters.toDate || undefined,
        },
      });
      setReviews(res.data?.data || []);
      if (res.data?.stats) setStats(res.data.stats);
      if (res.data?.pagination) setPagination(res.data.pagination);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load reviews.");
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, appliedFilters]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    setAppliedFilters({
      search: searchInput.trim(),
      reviewType: typeInput,
      rating: ratingInput,
      status: statusInput,
      fromDate: fromDateInput,
      toDate: toDateInput,
    });
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setTypeInput("all");
    setRatingInput("all");
    setStatusInput("all");
    setFromDateInput("");
    setToDateInput("");
    setCurrentPage(1);
    setAppliedFilters({
      search: "",
      reviewType: "all",
      rating: "all",
      status: "all",
      fromDate: "",
      toDate: "",
    });
  };

  const handleStatusChange = async (reviewId, newStatus) => {
    try {
      setUpdatingStatusId(reviewId);
      const res = await api.patch(`/reviews/admin/${reviewId}/status`, {
        status: newStatus,
      });
      toast.success(`Review marked as ${newStatus}`);
      if (viewReview && viewReview._id === reviewId && res.data?.data) {
        setViewReview(res.data.data);
      }
      fetchReviews();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update review status.",
      );
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleOpenReply = (rev) => {
    setReplyTarget(rev);
    setReplyText(rev.adminReply || "");
  };

  const handleSubmitReply = async (e) => {
    e.preventDefault();
    if (!replyTarget || savingReply) return;
    if (!replyText.trim()) {
      toast.error("Please enter a reply message");
      return;
    }

    try {
      setSavingReply(true);
      const res = await api.patch(`/reviews/admin/${replyTarget._id}/reply`, {
        adminReply: replyText.trim(),
      });
      toast.success("Response saved successfully!");
      if (viewReview && viewReview._id === replyTarget._id && res.data?.data) {
        setViewReview(res.data.data);
      }
      setReplyTarget(null);
      setReplyText("");
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save response.");
    } finally {
      setSavingReply(false);
    }
  };

  const handleDeleteReview = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.delete(`/reviews/admin/${deleteTarget._id}`);
      toast.success("Review deleted successfully.");
      if (viewReview && viewReview._id === deleteTarget._id) {
        setViewReview(null);
      }
      setDeleteTarget(null);
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete review.");
    } finally {
      setDeleting(false);
    }
  };

  const hasActiveFilters =
    Boolean(appliedFilters.search) ||
    appliedFilters.reviewType !== "all" ||
    appliedFilters.rating !== "all" ||
    appliedFilters.status !== "all" ||
    Boolean(appliedFilters.fromDate) ||
    Boolean(appliedFilters.toDate);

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
      label: "Total Reviews",
      value: stats.total.toLocaleString(),
      sub: `${stats.productCount} Product • ${stats.storeCount} Store`,
      subColor: "text-emerald-400",
      cardBg:
        "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30",
      iconBg:
        "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
      stroke: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.16)",
      icon: <FiStar size={20} className="text-white" />,
      path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
    },
    {
      key: "positive",
      label: "Positive Reviews",
      value: `${stats.positivePct}%`,
      sub: "4★ & 5★ ratings",
      subColor: "text-emerald-400",
      cardBg:
        "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30",
      iconBg:
        "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.16)",
      icon: <FiThumbsUp size={20} className="text-white" />,
      path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
    },
    {
      key: "negative",
      label: "Negative Reviews",
      value: `${stats.negativePct}%`,
      sub: "1★ to 3★ ratings",
      subColor: "text-rose-400",
      cardBg:
        "from-[#261a10]/90 via-[#141526] to-[#0b1123] border-amber-500/30",
      iconBg:
        "from-[#f59e0b] to-[#d97706] shadow-[0_0_24px_rgba(245,158,11,0.45)]",
      stroke: "#f59e0b",
      fill: "rgba(245, 158, 11, 0.16)",
      icon: <FiThumbsDown size={20} className="text-white" />,
      path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
    },
    {
      key: "responded",
      label: "Responded",
      value: `${stats.respondedPct}%`,
      sub: "Admin replies sent",
      subColor: "text-emerald-400",
      cardBg:
        "from-[#0c2924]/90 via-[#0b1824] to-[#0b1123] border-emerald-500/30",
      iconBg:
        "from-[#10b981] to-[#059669] shadow-[0_0_24px_rgba(16,185,129,0.45)]",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.16)",
      icon: <FiCornerUpLeft size={20} className="text-white" />,
      path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
    },
  ];

  if (loading && reviews.length === 0 && !hasActiveFilters) {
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
              <FiStar size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                Customer Reviews
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                Manage and respond to product &amp; store reviews
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAnalyticsOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition self-start sm:self-auto cursor-pointer"
          >
            <FiBarChart2 size={17} />
            View Analytics
          </button>
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.key}
            className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 ${card.cardBg}`}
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
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={handleApplyFilters}
        className="rounded-2xl border border-white/10 bg-[#0b1224] p-3.5 shadow-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_140px_130px_130px_auto_auto] gap-3 items-center">
          <div className="relative">
            <FiSearch
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search reviews by customer or product..."
              className="w-full rounded-xl border border-white/10 bg-[#080f20] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#5b47fb] focus:outline-none"
            />
          </div>

          <select
            value={typeInput}
            onChange={(e) => setTypeInput(e.target.value)}
            aria-label="Filter by review type"
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Types
            </option>
            <option value="product" className="bg-[#080f20]">
              Product Reviews
            </option>
            <option value="store" className="bg-[#080f20]">
              Store Reviews
            </option>
          </select>

          <select
            value={ratingInput}
            onChange={(e) => setRatingInput(e.target.value)}
            aria-label="Filter by rating"
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Ratings
            </option>
            <option value="5" className="bg-[#080f20]">
              5 Stars
            </option>
            <option value="4" className="bg-[#080f20]">
              4 Stars
            </option>
            <option value="3" className="bg-[#080f20]">
              3 Stars
            </option>
            <option value="2" className="bg-[#080f20]">
              2 Stars
            </option>
            <option value="1" className="bg-[#080f20]">
              1 Star
            </option>
          </select>

          <select
            value={statusInput}
            onChange={(e) => setStatusInput(e.target.value)}
            aria-label="Filter by status"
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Status
            </option>
            <option value="Pending" className="bg-[#080f20]">
              Pending
            </option>
            <option value="Approved" className="bg-[#080f20]">
              Approved
            </option>
            <option value="Rejected" className="bg-[#080f20]">
              Rejected
            </option>
          </select>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080f20] px-3 py-2">
            <input
              type="date"
              value={fromDateInput}
              onChange={(e) => setFromDateInput(e.target.value)}
              aria-label="From date"
              className="bg-transparent text-xs text-slate-200 [color-scheme:dark] focus:outline-none"
            />
            <span className="text-slate-500 text-xs">→</span>
            <input
              type="date"
              value={toDateInput}
              onChange={(e) => setToDateInput(e.target.value)}
              aria-label="To date"
              className="bg-transparent text-xs text-slate-200 [color-scheme:dark] focus:outline-none"
            />
          </div>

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
        </div>
      </form>

      {/* Reviews Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] text-left">
            <thead>
              <tr className="border-b border-white/10 bg-[#0e162c] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-4 px-5 w-12">#</th>
                <th className="py-4 px-4">Customer</th>
                <th className="py-4 px-4">Product / Type</th>
                <th className="py-4 px-4">Rating</th>
                <th className="py-4 px-4">Review</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <div className="flex justify-center">
                      <ThreeDotsAnimation />
                    </div>
                  </td>
                </tr>
              ) : reviews.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <FiInbox size={36} className="text-slate-500" />
                      <p className="text-base font-semibold text-white">
                        No Reviews Found
                      </p>
                      <p className="text-xs text-slate-400">
                        {hasActiveFilters
                          ? "Try adjusting your search or filter criteria."
                          : "Customer reviews will appear here once submitted."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                reviews.map((rev, idx) => {
                  const rowNum =
                    (pagination.page - 1) * pagination.limit + idx + 1;
                  const customerName = getCustomerName(rev.userId);
                  const hasAvatar =
                    rev.userId?.image &&
                    !rev.userId.image.includes("default-profile");
                  const isProductReview = rev.reviewType === "product";

                  return (
                    <tr
                      key={rev._id}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-3.5 px-5 text-slate-400">{rowNum}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          {hasAvatar ? (
                            <img
                              src={rev.userId.image}
                              alt={customerName}
                              className="h-9 w-9 shrink-0 rounded-full object-cover border border-white/15"
                            />
                          ) : (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5b47fb] to-[#2563eb] text-xs font-bold text-white">
                              {getInitials(rev.userId)}
                            </div>
                          )}
                          <span className="font-semibold text-white">
                            {customerName}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {isProductReview ? (
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#080f20] p-1">
                              <img
                                src={
                                  rev.productId?.images?.[0] ||
                                  "/images/default-product-01.png"
                                }
                                alt={rev.productId?.name || "Product"}
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-white truncate max-w-[180px]">
                                {rev.productId?.name || "Product Review"}
                              </p>
                              <span className="text-[11px] text-purple-300">
                                Product Review
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#5b47fb]/40 bg-[#5b47fb]/15 text-purple-300">
                              <FiShoppingBag size={16} />
                            </div>
                            <div>
                              <p className="font-medium text-white">
                                Tech Zone Store
                              </p>
                              <span className="text-[11px] text-indigo-300">
                                Store Review
                              </span>
                            </div>
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar
                              key={star}
                              size={13}
                              className={
                                star <= Number(rev.rating)
                                  ? "text-amber-400"
                                  : "text-slate-700"
                              }
                            />
                          ))}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 max-w-[260px]">
                        <p className="text-slate-200 text-xs sm:text-sm line-clamp-2">
                          {rev.comment}
                        </p>
                        {rev.adminReply && (
                          <p className="mt-1 text-[11px] text-emerald-400 truncate">
                            Replied: {rev.adminReply}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {formatShortDate(rev.createdAt)}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusPill status={rev.status} />
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View & moderate review"
                            onClick={() => setViewReview(rev)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white cursor-pointer"
                          >
                            <FiEye size={14} />
                          </button>
                          <button
                            type="button"
                            title="Reply to review"
                            onClick={() => handleOpenReply(rev)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-blue-500/50 hover:text-blue-300 cursor-pointer"
                          >
                            <FiCornerUpLeft size={14} />
                          </button>
                          <button
                            type="button"
                            title="Delete review"
                            onClick={() => setDeleteTarget(rev)}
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
            ? "Showing 0 reviews"
            : `Showing ${startIndex} to ${endIndex} of ${pagination.total} reviews`}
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

      {/* View & Moderate Review Modal */}
      {viewReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setViewReview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <div>
                <h3 className="text-base font-bold">
                  {getCustomerName(viewReview.userId)}
                </h3>
                <p className="text-xs text-slate-400">
                  {viewReview.userId?.email} &bull;{" "}
                  {viewReview.reviewType === "product"
                    ? "Product Review"
                    : "Store Review"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewReview(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm">
              {viewReview.reviewType === "product" && viewReview.productId && (
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080f20] p-3">
                  <img
                    src={
                      viewReview.productId.images?.[0] ||
                      "/images/default-product-01.png"
                    }
                    alt={viewReview.productId.name}
                    className="h-11 w-11 rounded-lg object-contain bg-[#0b1224] p-1"
                  />
                  <div>
                    <p className="text-xs text-slate-400">Reviewed Product</p>
                    <p className="font-semibold text-white">
                      {viewReview.productId.name}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      size={15}
                      className={
                        star <= Number(viewReview.rating)
                          ? "text-amber-400"
                          : "text-slate-700"
                      }
                    />
                  ))}
                </div>
                <StatusPill status={viewReview.status} />
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 text-slate-200 leading-relaxed">
                {viewReview.comment}
              </div>

              {viewReview.adminReply && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs">
                  <p className="font-semibold text-emerald-300 mb-1">
                    Admin Response
                  </p>
                  <p className="text-slate-200">{viewReview.adminReply}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  {["Approved", "Pending", "Rejected"].map((st) => (
                    <button
                      type="button"
                      key={st}
                      disabled={
                        updatingStatusId === viewReview._id ||
                        viewReview.status === st
                      }
                      onClick={() => handleStatusChange(viewReview._id, st)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer disabled:opacity-50 ${
                        viewReview.status === st
                          ? "bg-[#5b47fb] text-white"
                          : "border border-white/10 bg-[#080f20] text-slate-300 hover:border-purple-500/50 hover:text-white"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenReply(viewReview)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <FiCornerUpLeft size={13} />
                  {viewReview.adminReply ? "Edit Reply" : "Reply"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {replyTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !savingReply && setReplyTarget(null)}
        >
          <form
            role="dialog"
            aria-modal="true"
            onSubmit={handleSubmitReply}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <h3 className="text-base font-bold">
                Reply to {getCustomerName(replyTarget.userId)}
              </h3>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-xs text-slate-400 rounded-xl border border-white/10 bg-[#080f20] p-3">
                &ldquo;{replyTarget.comment}&rdquo;
              </p>
              <textarea
                rows={4}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your official response..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080f20] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#5b47fb] focus:outline-none"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  disabled={savingReply}
                  onClick={() => setReplyTarget(null)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingReply}
                  className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-60"
                >
                  {savingReply ? "Saving..." : "Send Reply"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Analytics Modal */}
      {analyticsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setAnalyticsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <div className="flex items-center gap-2">
                <FiBarChart2 size={17} className="text-purple-400" />
                <h3 className="text-base font-bold">Review Analytics</h3>
              </div>
              <button
                type="button"
                onClick={() => setAnalyticsOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>
            <div className="p-5 space-y-5 text-xs">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-white/10 bg-[#080f20] p-3">
                  <p className="text-slate-400">Approved</p>
                  <p className="text-lg font-bold text-emerald-400 mt-1">
                    {stats.approvedCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080f20] p-3">
                  <p className="text-slate-400">Pending</p>
                  <p className="text-lg font-bold text-blue-400 mt-1">
                    {stats.pendingCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080f20] p-3">
                  <p className="text-slate-400">Rejected</p>
                  <p className="text-lg font-bold text-rose-400 mt-1">
                    {stats.rejectedCount}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="font-semibold text-white">Rating Distribution</p>
                {stats.ratingBreakdown.map((item) => (
                  <div key={item.rating} className="flex items-center gap-3">
                    <span className="w-10 text-slate-300 font-medium">
                      {item.rating} ★
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5b47fb] to-[#2563eb]"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="w-16 text-right text-slate-400">
                      {item.count} ({item.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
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
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1224] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-white mb-2">
              Delete Review
            </h3>
            <p className="text-sm text-slate-300">
              Delete review by{" "}
              <strong className="text-purple-300">
                {getCustomerName(deleteTarget.userId)}
              </strong>
              ? This action cannot be undone.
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
                onClick={handleDeleteReview}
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

export default AdminReviewsPage;
