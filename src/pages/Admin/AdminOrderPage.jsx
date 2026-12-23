import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiShoppingCart,
  FiCheck,
  FiClock,
  FiX,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiTruck,
  FiMoreVertical,
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
  FiInbox,
} from "react-icons/fi";
import { BsBank2, BsCashCoin } from "react-icons/bs";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";
import OrderDetailsModal from "../../components/admin/OrderDetailsModal.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const formatTableDate = (dateValue) => {
  if (!dateValue) return "-";
  const d = new Date(dateValue);
  const pad = (v) => String(v).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const STAT_CARDS = [
  {
    key: "totalOrders",
    label: "Total Orders",
    trend: "+12%",
    trendUp: true,
    filterStatus: "all",
    cardBg:
      "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30 hover:border-[#6c5ce7]/60",
    iconBg: "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
    trendColor: "text-emerald-400",
    stroke: "#7c3aed",
    fill: "rgba(124, 58, 237, 0.16)",
    icon: <FiShoppingCart size={20} className="text-white" />,
    path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
  },
  {
    key: "delivered",
    label: "Delivered",
    trend: "+10%",
    trendUp: true,
    filterStatus: "Delivered",
    cardBg:
      "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30 hover:border-blue-400/60",
    iconBg: "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
    trendColor: "text-blue-400",
    stroke: "#3b82f6",
    fill: "rgba(59, 130, 246, 0.16)",
    icon: <FiCheck size={20} strokeWidth={2.5} className="text-white" />,
    path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
  },
  {
    key: "pending",
    label: "Pending",
    trend: "Active",
    trendUp: true,
    filterStatus: "Pending",
    cardBg:
      "from-[#261a10]/90 via-[#141526] to-[#0b1123] border-amber-500/30 hover:border-amber-400/60",
    iconBg: "from-[#f59e0b] to-[#d97706] shadow-[0_0_24px_rgba(245,158,11,0.45)]",
    trendColor: "text-amber-400",
    stroke: "#f59e0b",
    fill: "rgba(245, 158, 11, 0.16)",
    icon: <FiClock size={20} className="text-white" />,
    path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    trend: "Tracked",
    trendUp: false,
    filterStatus: "Cancelled",
    cardBg:
      "from-[#2a121e]/90 via-[#151326] to-[#0b1123] border-rose-500/30 hover:border-rose-400/60",
    iconBg: "from-[#e11d48] to-[#be123c] shadow-[0_0_24px_rgba(225,29,72,0.45)]",
    trendColor: "text-rose-400",
    stroke: "#f43f5e",
    fill: "rgba(244, 63, 94, 0.16)",
    icon: <FiX size={20} strokeWidth={2.5} className="text-white" />,
    path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
  },
];

const PaymentBadge = ({ order }) => {
  const method = order.paymentMethod;
  const brand = (order.paymentSummary?.brand || "").toUpperCase();

  if (method === "card") {
    if (brand === "MC" || brand === "MASTERCARD") {
      return (
        <div className="inline-flex items-center" title="Mastercard">
          <span className="h-5 w-5 rounded-full bg-[#eb001b] inline-block" />
          <span className="-ml-2 h-5 w-5 rounded-full bg-[#f79e1b]/90 inline-block" />
        </div>
      );
    }
    if (brand === "AMEX") {
      return (
        <div className="inline-flex h-6 w-12 items-center justify-center rounded bg-[#2671b9] px-1.5">
          <span className="text-[10px] font-bold text-white">AMEX</span>
        </div>
      );
    }
    return (
      <div className="inline-flex h-6 w-12 items-center justify-center rounded bg-[#1d4ed8] px-1.5 shadow-sm">
        <span className="text-[11px] font-extrabold tracking-tight text-white">
          VISA
        </span>
      </div>
    );
  }

  if (method === "ezcash") {
    return (
      <div className="inline-flex items-center gap-1 rounded-md bg-[#1a1333] border border-amber-500/30 px-2 py-1">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-extrabold text-white">
          e
        </span>
        <span className="text-xs font-bold text-amber-400">z</span>
        <span className="text-[11px] font-semibold text-white">cash</span>
      </div>
    );
  }

  if (method === "bank") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-purple-500/30 bg-purple-500/10 px-2.5 py-1 text-xs font-medium text-purple-300">
        <BsBank2 size={13} />
        Bank
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
      <BsCashCoin size={13} />
      COD
    </span>
  );
};

const StatusPill = ({ status }) => {
  switch (status) {
    case "Delivered":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[#050a16]">
            <FiCheck size={10} strokeWidth={3} />
          </span>
          Delivered
        </span>
      );
    case "Processing":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-500 text-[#050a16]">
            <FiCheck size={10} strokeWidth={3} />
          </span>
          Processing
        </span>
      );
    case "Shipped":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-300">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-purple-500 text-white">
            <FiTruck size={9} />
          </span>
          Shipped
        </span>
      );
    case "Cancelled":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500 text-white">
            <FiX size={10} strokeWidth={3} />
          </span>
          Cancelled
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          {status || "Pending"}
        </span>
      );
  }
};

const QUICK_STATUSES = [
  "Order Confirmed",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const AdminOrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    delivered: 0,
    pending: 0,
    cancelled: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  // Filter inputs (draft) + applied filters
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("all");
  const [paymentInput, setPaymentInput] = useState("all");
  const [fromDateInput, setFromDateInput] = useState("");
  const [toDateInput, setToDateInput] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    status: "all",
    paymentMethod: "all",
    fromDate: "",
    toDate: "",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Modals & action menus
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusModalOrder, setStatusModalOrder] = useState(null);
  const [nextStatusValue, setNextStatusValue] = useState("Order Confirmed");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [exporting, setExporting] = useState(false);

  const menuContainerRef = useRef(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/orders/admin", {
        params: {
          page: currentPage,
          limit: 8,
          search: appliedFilters.search || undefined,
          status: appliedFilters.status !== "all" ? appliedFilters.status : undefined,
          paymentMethod:
            appliedFilters.paymentMethod !== "all"
              ? appliedFilters.paymentMethod
              : undefined,
          fromDate: appliedFilters.fromDate || undefined,
          toDate: appliedFilters.toDate || undefined,
        },
      });
      setOrders(res.data?.data || []);
      if (res.data?.stats) {
        setStats(res.data.stats);
      }
      if (res.data?.pagination) {
        setPagination(res.data.pagination);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch orders.",
      );
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, appliedFilters]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Listen for new orders from elsewhere
  useEffect(() => {
    const handleRefresh = () => fetchOrders();
    window.addEventListener("admin-orders-updated", handleRefresh);
    return () => window.removeEventListener("admin-orders-updated", handleRefresh);
  }, [fetchOrders]);

  // Sync top-bar search param (?search=...) and notification click (?view=<orderId>)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get("search");
    const viewOrderId = location.state?.openOrderId || params.get("view");

    if (urlSearch !== null) {
      setSearchInput(urlSearch);
      setCurrentPage(1);
      setAppliedFilters((prev) =>
        prev.search === urlSearch ? prev : { ...prev, search: urlSearch },
      );
    }

    if (viewOrderId) {
      const openFromNotification = async () => {
        try {
          const res = await api.get(`/orders/admin/${viewOrderId}`);
          if (res.data?.data) {
            setSelectedOrder(res.data.data);
            await api.patch(`/orders/admin/${viewOrderId}/read`);
            window.dispatchEvent(new Event("admin-orders-updated"));
          }
        } catch (error) {
          console.error("Failed to open order from notification:", error);
          toast.error("Unable to load order details.");
        }
      };
      openFromNotification();
    }
  }, [location.search, location.state]);

  // Close row dropdown menu on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target)
      ) {
        setOpenMenuId(null);
      }
    };
    if (openMenuId) {
      document.addEventListener("mousedown", handleOutside);
    }
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [openMenuId]);

  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    setAppliedFilters({
      search: searchInput.trim(),
      status: statusInput,
      paymentMethod: paymentInput,
      fromDate: fromDateInput,
      toDate: toDateInput,
    });
  };

  const handleClearFilters = () => {
    setSearchInput("");
    setStatusInput("all");
    setPaymentInput("all");
    setFromDateInput("");
    setToDateInput("");
    setCurrentPage(1);
    setAppliedFilters({
      search: "",
      status: "all",
      paymentMethod: "all",
      fromDate: "",
      toDate: "",
    });
    if (location.search) {
      navigate("/admin/orders", { replace: true });
    }
  };

  const handleStatCardClick = (filterStatus) => {
    setStatusInput(filterStatus);
    setCurrentPage(1);
    setAppliedFilters((prev) => ({ ...prev, status: filterStatus }));
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(true);
      const res = await api.patch(`/orders/admin/${orderId}/status`, {
        status: newStatus,
      });
      const updated = res.data?.data;
      toast.success(`Order updated to ${newStatus}`);

      if (selectedOrder?._id === orderId && updated) {
        setSelectedOrder(updated);
      }
      setStatusModalOrder(null);
      setOpenMenuId(null);
      fetchOrders();
      window.dispatchEvent(new Event("admin-orders-updated"));
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update order status.",
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleOpenOrderView = async (order) => {
    setSelectedOrder(order);
    setOpenMenuId(null);
    if (!order.adminRead) {
      try {
        await api.patch(`/orders/admin/${order._id}/read`);
        window.dispatchEvent(new Event("admin-orders-updated"));
      } catch {
        // Ignore read error
      }
    }
  };

  const handleExportCsv = async () => {
    try {
      setExporting(true);
      const res = await api.get("/orders/admin", {
        params: {
          all: "true",
          search: appliedFilters.search || undefined,
          status: appliedFilters.status !== "all" ? appliedFilters.status : undefined,
          paymentMethod:
            appliedFilters.paymentMethod !== "all"
              ? appliedFilters.paymentMethod
              : undefined,
          fromDate: appliedFilters.fromDate || undefined,
          toDate: appliedFilters.toDate || undefined,
        },
      });
      const exportRows = res.data?.data || [];
      if (exportRows.length === 0) {
        toast.error("No orders to export.");
        return;
      }

      const headers = [
        "Order ID",
        "Customer",
        "Email",
        "Phone",
        "Date",
        "Total Amount",
        "Payment Method",
        "Status",
      ];
      const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
      const csvLines = [
        headers.join(","),
        ...exportRows.map((o) =>
          [
            escapeCsv(o.orderNumber),
            escapeCsv(
              `${o.shippingInfo?.firstName || ""} ${o.shippingInfo?.lastName || ""}`.trim(),
            ),
            escapeCsv(o.shippingInfo?.email),
            escapeCsv(o.shippingInfo?.phone),
            escapeCsv(formatTableDate(o.orderDate || o.createdAt)),
            escapeCsv(o.total),
            escapeCsv(o.paymentSummary?.label || o.paymentMethod),
            escapeCsv(o.status),
          ].join(","),
        ),
      ];

      const blob = new Blob([csvLines.join("\n")], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `techzone-orders-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Orders exported successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to export orders.");
    } finally {
      setExporting(false);
    }
  };

  const hasActiveFilters =
    appliedFilters.search ||
    appliedFilters.status !== "all" ||
    appliedFilters.paymentMethod !== "all" ||
    appliedFilters.fromDate ||
    appliedFilters.toDate;

  const startIndex =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const endIndex = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

  // Build pagination numbers
  const getPageNumbers = () => {
    const total = pagination.totalPages || 1;
    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    const pages = [1];
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(total - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < total - 2) pages.push("...");
    pages.push(total);
    return pages;
  };

  return (
    <div className="w-full text-white space-y-6 pb-8">
      {/* Page Title & Export Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Orders
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage and track customer orders
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={exporting}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5b47fb]/50 bg-[#141236] hover:bg-[#1e1a4f] px-4 py-2.5 text-sm font-medium text-purple-200 shadow-[0_0_20px_rgba(91,71,251,0.18)] transition cursor-pointer disabled:opacity-60"
        >
          <FiDownload size={16} />
          {exporting ? "Exporting..." : "Export Orders"}
        </button>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAT_CARDS.map((card) => {
          const isSelectedCard = appliedFilters.status === card.filterStatus;
          return (
            <button
              type="button"
              key={card.key}
              onClick={() => handleStatCardClick(card.filterStatus)}
              className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 text-left transition-all duration-300 cursor-pointer ${
                card.cardBg
              } ${isSelectedCard ? "ring-1 ring-[#6c5ce7]/60" : ""}`}
            >
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${card.iconBg}`}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white leading-none">
                      {stats[card.key] ?? 0}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-300">
                      {card.label}
                    </p>
                  </div>
                </div>

                <span className={`text-xs font-semibold ${card.trendColor}`}>
                  {card.trend}
                </span>
              </div>

              {/* Mini Sparkline Wave */}
              <svg
                viewBox="0 0 140 38"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-10 w-36 opacity-80"
              >
                <path
                  d={`${card.path} L140,38 L0,38 Z`}
                  fill={card.fill}
                />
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_160px_170px_minmax(0,1.2fr)_auto] gap-3 items-center">
          {/* Search Input */}
          <div className="relative">
            <FiSearch
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by Order ID, Customer Name..."
              className="w-full rounded-xl border border-white/10 bg-[#080f20] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#5b47fb] focus:outline-none"
            />
          </div>

          {/* Status Select */}
          <select
            value={statusInput}
            onChange={(e) => setStatusInput(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Status
            </option>
            <option value="Order Confirmed" className="bg-[#080f20]">
              Order Confirmed
            </option>
            <option value="Pending" className="bg-[#080f20]">
              Pending
            </option>
            <option value="Processing" className="bg-[#080f20]">
              Processing
            </option>
            <option value="Shipped" className="bg-[#080f20]">
              Shipped
            </option>
            <option value="Delivered" className="bg-[#080f20]">
              Delivered
            </option>
            <option value="Cancelled" className="bg-[#080f20]">
              Cancelled
            </option>
          </select>

          {/* Payment Select */}
          <select
            value={paymentInput}
            onChange={(e) => setPaymentInput(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              Any Payment
            </option>
            <option value="card" className="bg-[#080f20]">
              Credit / Debit Card
            </option>
            <option value="ezcash" className="bg-[#080f20]">
              eZ Cash
            </option>
            <option value="bank" className="bg-[#080f20]">
              Bank Transfer
            </option>
            <option value="cod" className="bg-[#080f20]">
              Cash on Delivery
            </option>
          </select>

          {/* Date Range */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080f20] px-3 py-2">
            <FiCalendar size={15} className="shrink-0 text-slate-400" />
            <input
              type="date"
              aria-label="From Date"
              value={fromDateInput}
              onChange={(e) => setFromDateInput(e.target.value)}
              className="w-full bg-transparent text-xs text-slate-200 focus:outline-none [color-scheme:dark]"
            />
            <span className="text-slate-500 text-xs">&rarr;</span>
            <input
              type="date"
              aria-label="To Date"
              value={toDateInput}
              onChange={(e) => setToDateInput(e.target.value)}
              className="w-full bg-transparent text-xs text-slate-200 focus:outline-none [color-scheme:dark]"
            />
          </div>

          {/* Filter & Reset Buttons */}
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
                onClick={handleClearFilters}
                title="Reset filters"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-[#080f20] px-3 py-2.5 text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead>
              <tr className="border-b border-white/10 bg-[#0e162c] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-4 px-5 w-12">#</th>
                <th className="py-4 px-4">Order ID</th>
                <th className="py-4 px-4">Customer</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Total Amount</th>
                <th className="py-4 px-4">Payment Method</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-16">
                    <div className="flex justify-center">
                      <ThreeDotsAnimation />
                    </div>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <FiInbox size={36} className="text-slate-500" />
                      <p className="text-base font-semibold text-white">
                        No Orders Found
                      </p>
                      <p className="text-xs text-slate-400">
                        {hasActiveFilters
                          ? "Try adjusting your search or filter criteria."
                          : "Customer orders will appear here once placed."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((order, index) => {
                  const rowNum =
                    (pagination.page - 1) * pagination.limit + index + 1;
                  const customerName =
                    `${order.shippingInfo?.firstName || ""} ${order.shippingInfo?.lastName || ""}`.trim() ||
                    "Customer";

                  return (
                    <tr
                      key={order._id}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-4 px-5 text-slate-400">{rowNum}</td>
                      <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                        #{order.orderNumber}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-medium text-slate-100">
                          {customerName}
                        </p>
                        <p className="text-xs text-slate-400">
                          {order.shippingInfo?.email}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-slate-300 whitespace-nowrap">
                        {formatTableDate(order.orderDate || order.createdAt)}
                      </td>
                      <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                        {fmt(order.total)}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <PaymentBadge order={order} />
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <StatusPill status={order.status} />
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <div className="relative flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View order details"
                            aria-label={`View order ${order.orderNumber}`}
                            onClick={() => handleOpenOrderView(order)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white transition cursor-pointer"
                          >
                            <FiEye size={15} />
                          </button>

                          <button
                            type="button"
                            title="Update order status"
                            aria-label={`Update status for ${order.orderNumber}`}
                            onClick={() => {
                              setStatusModalOrder(order);
                              setNextStatusValue(order.status || "Order Confirmed");
                              setOpenMenuId(null);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white transition cursor-pointer"
                          >
                            <FiTruck size={15} />
                          </button>

                          <div
                            className="relative"
                            ref={openMenuId === order._id ? menuContainerRef : null}
                          >
                            <button
                              type="button"
                              title="More actions"
                              aria-label={`More actions for ${order.orderNumber}`}
                              onClick={() =>
                                setOpenMenuId(
                                  openMenuId === order._id ? null : order._id,
                                )
                              }
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white transition cursor-pointer"
                            >
                              <FiMoreVertical size={15} />
                            </button>

                            {openMenuId === order._id && (
                              <div className="absolute right-0 top-10 z-30 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#0f172e] py-1 shadow-2xl">
                                <button
                                  type="button"
                                  onClick={() => handleOpenOrderView(order)}
                                  className="w-full px-3.5 py-2 text-left text-xs text-slate-200 hover:bg-white/5 cursor-pointer"
                                >
                                  View Order Details
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard?.writeText(order.orderNumber);
                                    toast.success("Order ID copied!");
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-3.5 py-2 text-left text-xs text-slate-200 hover:bg-white/5 cursor-pointer"
                                >
                                  Copy Order ID
                                </button>
                                <div className="my-1 border-t border-white/10" />
                                {["Processing", "Shipped", "Delivered", "Cancelled"].map(
                                  (st) => (
                                    <button
                                      type="button"
                                      key={st}
                                      onClick={() =>
                                        handleUpdateOrderStatus(order._id, st)
                                      }
                                      className={`w-full px-3.5 py-2 text-left text-xs hover:bg-white/5 cursor-pointer ${
                                        st === "Cancelled"
                                          ? "text-rose-400"
                                          : "text-slate-200"
                                      }`}
                                    >
                                      Mark as {st}
                                    </button>
                                  ),
                                )}
                              </div>
                            )}
                          </div>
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
          {pagination.total === 0
            ? "Showing 0 orders"
            : `Showing ${startIndex} to ${endIndex} of ${pagination.total} orders`}
        </p>

        {pagination.totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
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
                    currentPage === num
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
              disabled={currentPage >= pagination.totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0b1224] text-slate-300 hover:border-purple-500/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          updatingStatus={updatingStatus}
          onUpdateStatus={handleUpdateOrderStatus}
          onClose={() => {
            setSelectedOrder(null);
            if (location.search.includes("view=")) {
              navigate("/admin/orders", { replace: true });
            }
          }}
        />
      )}

      {/* Quick Status Update Modal */}
      {statusModalOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setStatusModalOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Update order status"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1224] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold">
                Update Status (#{statusModalOrder.orderNumber})
              </h3>
              <button
                type="button"
                onClick={() => setStatusModalOrder(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="space-y-2 mb-5">
              {QUICK_STATUSES.map((st) => (
                <button
                  type="button"
                  key={st}
                  onClick={() => setNextStatusValue(st)}
                  className={`w-full flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition cursor-pointer ${
                    nextStatusValue === st
                      ? "border-[#5b47fb] bg-[#5b47fb]/20 text-white font-semibold"
                      : "border-white/10 bg-[#0f172e] text-slate-300 hover:border-purple-500/40"
                  }`}
                >
                  <span>{st}</span>
                  {nextStatusValue === st && (
                    <FiCheck size={16} className="text-purple-400" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setStatusModalOrder(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() =>
                  handleUpdateOrderStatus(statusModalOrder._id, nextStatusValue)
                }
                className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
              >
                {updatingStatus ? "Updating..." : "Update Status"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrderPage;
