import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import {
  FiUsers,
  FiCheck,
  FiUserPlus,
  FiUserX,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiClock,
  FiSlash,
  FiMail,
  FiPhone,
  FiCalendar,
  FiShoppingBag,
  FiInbox,
} from "react-icons/fi";
import { FaCrown } from "react-icons/fa";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const formatJoinDate = (dateValue) => {
  if (!dateValue) return "-";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const CUSTOMER_STATUSES = ["Active", "VIP", "Pending", "Suspended"];

const StatusPill = ({ status }) => {
  if (status === "VIP") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/35 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300">
        <FaCrown size={11} className="text-sky-400" />
        VIP
      </span>
    );
  }
  if (status === "Pending") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
        <FiClock size={11} className="text-amber-400" />
        Pending
      </span>
    );
  }
  if (status === "Suspended") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
        <FiSlash size={11} className="text-rose-400" />
        Suspended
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

const CustomerAvatar = ({ customer, size = "h-9 w-9" }) => {
  const hasCustomImage =
    customer.image && !customer.image.includes("default-profile");
  const initials = `${(customer.firstName || "C")[0]}${(customer.lastName || "")[0] || ""}`.toUpperCase();

  if (hasCustomImage) {
    return (
      <img
        src={customer.image}
        alt={customer.fullName}
        referrerPolicy="no-referrer"
        className={`${size} shrink-0 rounded-full object-cover border border-white/15`}
      />
    );
  }

  return (
    <div
      className={`${size} shrink-0 rounded-full bg-gradient-to-br from-[#5b47fb] to-[#2563eb] border border-white/15 flex items-center justify-center text-xs font-bold text-white`}
    >
      {initials}
    </div>
  );
};

const AdminCustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeCustomers: 0,
    newCustomers: 0,
    inactiveCustomers: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState("all");
  const [joinDateInput, setJoinDateInput] = useState("all");
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    status: "all",
    joinDate: "all",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Modals
  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    status: "Active",
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/customers", {
        params: {
          page: currentPage,
          limit: 8,
          search: appliedFilters.search || undefined,
          status:
            appliedFilters.status !== "all" ? appliedFilters.status : undefined,
          joinDate:
            appliedFilters.joinDate !== "all"
              ? appliedFilters.joinDate
              : undefined,
        },
      });
      setCustomers(res.data?.data || []);
      if (res.data?.stats) setStats(res.data.stats);
      if (res.data?.pagination) setPagination(res.data.pagination);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch customers.",
      );
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, appliedFilters]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleApplyFilters = (e) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    setAppliedFilters({
      search: searchInput.trim(),
      status: statusInput,
      joinDate: joinDateInput,
    });
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setStatusInput("all");
    setJoinDateInput("all");
    setCurrentPage(1);
    setAppliedFilters({ search: "", status: "all", joinDate: "all" });
  };

  const handleStatCardClick = (filterStatus, filterJoin = "all") => {
    setStatusInput(filterStatus);
    setJoinDateInput(filterJoin);
    setCurrentPage(1);
    setAppliedFilters((prev) => ({
      ...prev,
      status: filterStatus,
      joinDate: filterJoin,
    }));
  };

  const openEditModal = (customer) => {
    setEditCustomer(customer);
    setEditForm({
      firstName: customer.firstName || "",
      lastName: customer.lastName || "",
      phone: customer.phone === "-" ? "" : customer.phone || "",
      status: customer.status || "Active",
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editCustomer) return;
    if (!editForm.firstName.trim() || !editForm.lastName.trim()) {
      toast.error("First name and last name are required.");
      return;
    }

    try {
      setSavingEdit(true);
      await api.patch(`/admin/customers/${editCustomer._id}`, editForm);
      toast.success("Customer updated successfully.");
      setEditCustomer(null);
      fetchCustomers();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update customer.",
      );
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteCustomer = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.delete(`/admin/customers/${deleteTarget._id}`);
      toast.success("Customer deleted successfully.");
      setDeleteTarget(null);
      fetchCustomers();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete customer.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = async () => {
    try {
      setExporting(true);
      const res = await api.get("/admin/customers", {
        params: {
          all: "true",
          search: appliedFilters.search || undefined,
          status:
            appliedFilters.status !== "all" ? appliedFilters.status : undefined,
          joinDate:
            appliedFilters.joinDate !== "all"
              ? appliedFilters.joinDate
              : undefined,
        },
      });
      const rows = res.data?.data || [];
      if (rows.length === 0) {
        toast.error("No customers to export.");
        return;
      }

      const headers = [
        "Customer",
        "Email",
        "Phone",
        "Join Date",
        "Status",
        "Orders",
        "Total Spent",
      ];
      const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
      const csvLines = [
        headers.join(","),
        ...rows.map((c) =>
          [
            escapeCsv(c.fullName),
            escapeCsv(c.email),
            escapeCsv(c.phone),
            escapeCsv(formatJoinDate(c.joinDate)),
            escapeCsv(c.status),
            escapeCsv(c.ordersCount),
            escapeCsv(c.totalSpent),
          ].join(","),
        ),
      ];

      const blob = new Blob([csvLines.join("\n")], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `techzone-customers-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Customers exported successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to export customers.",
      );
    } finally {
      setExporting(false);
    }
  };

  const hasActiveFilters =
    appliedFilters.search ||
    appliedFilters.status !== "all" ||
    appliedFilters.joinDate !== "all";

  const startIndex =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const endIndex = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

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
      i += 1
    ) {
      pages.push(i);
    }
    if (currentPage < total - 2) pages.push("...");
    pages.push(total);
    return pages;
  };

  const statCards = [
    {
      key: "totalCustomers",
      label: "Total Customers",
      value: Number(stats.totalCustomers || 0).toLocaleString(),
      sub: "Registered",
      subColor: "text-emerald-400",
      filterStatus: "all",
      filterJoin: "all",
      cardBg:
        "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30 hover:border-[#6c5ce7]/60",
      iconBg:
        "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
      stroke: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.16)",
      icon: <FiUsers size={20} className="text-white" />,
      path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
    },
    {
      key: "activeCustomers",
      label: "Active Customers",
      value: Number(stats.activeCustomers || 0).toLocaleString(),
      sub: "Active & VIP",
      subColor: "text-emerald-400",
      filterStatus: "Active",
      filterJoin: "all",
      cardBg:
        "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30 hover:border-blue-400/60",
      iconBg:
        "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.16)",
      icon: <FiCheck size={20} strokeWidth={2.5} className="text-white" />,
      path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
    },
    {
      key: "newCustomers",
      label: "New Customers",
      value: Number(stats.newCustomers || 0).toLocaleString(),
      sub: "Last 30 days",
      subColor: "text-emerald-400",
      filterStatus: "all",
      filterJoin: "30d",
      cardBg:
        "from-[#0c2924]/90 via-[#0b1824] to-[#0b1123] border-emerald-500/30 hover:border-emerald-400/60",
      iconBg:
        "from-[#10b981] to-[#059669] shadow-[0_0_24px_rgba(16,185,129,0.45)]",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.16)",
      icon: <FiUserPlus size={20} className="text-white" />,
      path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
    },
    {
      key: "inactiveCustomers",
      label: "Inactive Customers",
      value: Number(stats.inactiveCustomers || 0).toLocaleString(),
      sub: "Suspended / Pending",
      subColor: "text-rose-400",
      filterStatus: "Suspended",
      filterJoin: "all",
      cardBg:
        "from-[#261233]/90 via-[#151326] to-[#0b1123] border-purple-500/30 hover:border-rose-400/60",
      iconBg:
        "from-[#9333ea] to-[#db2777] shadow-[0_0_24px_rgba(147,51,234,0.45)]",
      stroke: "#f43f5e",
      fill: "rgba(244, 63, 94, 0.16)",
      icon: <FiUserX size={20} className="text-white" />,
      path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
    },
  ];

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
              <FiUsers size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                Customers
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                Manage your customers and their information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={exporting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition self-start sm:self-auto cursor-pointer disabled:opacity-60"
          >
            <FiDownload size={16} />
            {exporting ? "Exporting..." : "Export Customers"}
          </button>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const isSelected =
            appliedFilters.status === card.filterStatus &&
            appliedFilters.joinDate === card.filterJoin;

          return (
            <button
              type="button"
              key={card.key}
              onClick={() =>
                handleStatCardClick(card.filterStatus, card.filterJoin)
              }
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_180px_180px_auto] gap-3 items-center">
          <div className="relative">
            <FiSearch
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by name, email or phone..."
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
            {CUSTOMER_STATUSES.map((st) => (
              <option key={st} value={st} className="bg-[#080f20]">
                {st}
              </option>
            ))}
          </select>

          <select
            value={joinDateInput}
            onChange={(e) => setJoinDateInput(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-slate-200 focus:border-[#5b47fb] focus:outline-none"
          >
            <option value="all" className="bg-[#080f20]">
              All Join Date
            </option>
            <option value="7d" className="bg-[#080f20]">
              Last 7 Days
            </option>
            <option value="30d" className="bg-[#080f20]">
              Last 30 Days
            </option>
            <option value="90d" className="bg-[#080f20]">
              Last 90 Days
            </option>
            <option value="365d" className="bg-[#080f20]">
              Last Year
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
        </div>
      </form>

      {/* Customers Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead>
              <tr className="border-b border-white/10 bg-[#0e162c] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-4 px-5 w-12">#</th>
                <th className="py-4 px-4">Customer</th>
                <th className="py-4 px-4">Email</th>
                <th className="py-4 px-4">Phone</th>
                <th className="py-4 px-4">Join Date</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-16">
                    <div className="flex justify-center">
                      <ThreeDotsAnimation />
                    </div>
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <FiInbox size={36} className="text-slate-500" />
                      <p className="text-base font-semibold text-white">
                        No Customers Found
                      </p>
                      <p className="text-xs text-slate-400">
                        {hasActiveFilters
                          ? "Try adjusting your search or filter criteria."
                          : "Registered customers will appear here."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                customers.map((customer, index) => {
                  const rowNum =
                    (pagination.page - 1) * pagination.limit + index + 1;

                  return (
                    <tr
                      key={customer._id}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-3.5 px-5 text-slate-400">{rowNum}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <CustomerAvatar customer={customer} />
                          <span className="font-semibold text-white whitespace-nowrap">
                            {customer.fullName}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        {customer.email}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {customer.phone}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                        {formatJoinDate(customer.joinDate)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusPill status={customer.status} />
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View customer details"
                            aria-label={`View ${customer.fullName}`}
                            onClick={() => setViewCustomer(customer)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-purple-500/50 hover:text-white transition cursor-pointer"
                          >
                            <FiEye size={15} />
                          </button>

                          <button
                            type="button"
                            title="Edit customer"
                            aria-label={`Edit ${customer.fullName}`}
                            onClick={() => openEditModal(customer)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#111a33] text-slate-300 hover:border-blue-500/50 hover:text-blue-300 transition cursor-pointer"
                          >
                            <FiEdit2 size={14} />
                          </button>

                          <button
                            type="button"
                            title="Delete customer"
                            aria-label={`Delete ${customer.fullName}`}
                            onClick={() => setDeleteTarget(customer)}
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
          {pagination.total === 0
            ? "Showing 0 customers"
            : `Showing ${startIndex} to ${endIndex} of ${pagination.total} customers`}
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

      {/* View Customer Modal */}
      {viewCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setViewCustomer(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={viewCustomer.fullName}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-6 py-4">
              <div className="flex items-center gap-3">
                <CustomerAvatar customer={viewCustomer} size="h-11 w-11" />
                <div>
                  <h2 className="text-base font-bold text-white">
                    {viewCustomer.fullName}
                  </h2>
                  <div className="mt-1">
                    <StatusPill status={viewCustomer.status} />
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewCustomer(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#0f172e] p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Total Orders
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-lg font-bold text-white">
                    <FiShoppingBag className="text-purple-400" size={16} />
                    {viewCustomer.ordersCount}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0f172e] p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Total Spent
                  </p>
                  <p className="mt-1 text-lg font-bold text-purple-400">
                    {fmt(viewCustomer.totalSpent)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0f172e] p-4 space-y-2.5 text-xs text-slate-300">
                <p className="flex items-center gap-2">
                  <FiMail className="text-purple-400" size={14} />
                  <span>{viewCustomer.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <FiPhone className="text-purple-400" size={14} />
                  <span>{viewCustomer.phone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <FiCalendar className="text-purple-400" size={14} />
                  <span>Joined: {formatJoinDate(viewCustomer.joinDate)}</span>
                </p>
                {viewCustomer.lastOrderDate && (
                  <p className="flex items-center gap-2">
                    <FiClock className="text-purple-400" size={14} />
                    <span>
                      Last Order: {formatJoinDate(viewCustomer.lastOrderDate)}
                    </span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 bg-[#101832] px-6 py-3.5">
              <button
                type="button"
                onClick={() => setViewCustomer(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = viewCustomer;
                  setViewCustomer(null);
                  openEditModal(target);
                }}
                className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Edit Customer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Customer Modal */}
      {editCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !savingEdit && setEditCustomer(null)}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-label="Edit customer"
            onSubmit={handleSaveEdit}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-6 py-4">
              <h3 className="text-base font-bold">Edit Customer</h3>
              <button
                type="button"
                onClick={() => setEditCustomer(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={editForm.firstName}
                    onChange={(e) =>
                      setEditForm({ ...editForm, firstName: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2 text-sm text-white focus:border-[#5b47fb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={editForm.lastName}
                    onChange={(e) =>
                      setEditForm({ ...editForm, lastName: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2 text-sm text-white focus:border-[#5b47fb] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm({ ...editForm, phone: e.target.value })
                  }
                  placeholder="077 123 4567"
                  className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2 text-sm text-white focus:border-[#5b47fb] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Status
                </label>
                <select
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm({ ...editForm, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3 py-2 text-sm text-white focus:border-[#5b47fb] focus:outline-none"
                >
                  {CUSTOMER_STATUSES.map((st) => (
                    <option key={st} value={st} className="bg-[#080f20]">
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 bg-[#101832] px-6 py-3.5">
              <button
                type="button"
                disabled={savingEdit}
                onClick={() => setEditCustomer(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-60"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Customer Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirm delete customer"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1224] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 border border-rose-500/30">
                <FiTrash2 size={18} />
              </div>
              <h3 className="text-base font-bold text-white">
                Delete Customer
              </h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-white">{deleteTarget.fullName}</strong> (
              {deleteTarget.email})? This action cannot be undone.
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
                onClick={handleDeleteCustomer}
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

export default AdminCustomersPage;
