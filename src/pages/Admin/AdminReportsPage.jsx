import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiBarChart2,
  FiShoppingBag,
  FiShoppingCart,
  FiUsers,
  FiBox,
  FiCalendar,
  FiPieChart,
  FiZap,
  FiDownload,
  FiEye,
  FiCheck,
  FiTruck,
  FiX,
  FiSliders,
} from "react-icons/fi";
import { BsTrophy } from "react-icons/bs";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";
import OrderDetailsModal from "../../components/admin/OrderDetailsModal.jsx";

const fmt = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const formatShortDate = (dateValue) => {
  if (!dateValue) return "-";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatCompactAxis = (val) => {
  if (val >= 1000000) return `${(val / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (val >= 1000) return `${Math.round(val / 1000)}k`;
  return String(val);
};

const buildSmoothPath = (points) => {
  if (points.length === 0) return "";
  if (points.length === 1) return `M${points[0].x},${points[0].y}`;
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C${cx},${p0.y} ${cx},${p1.y} ${p1.x},${p1.y}`;
  }
  return d;
};

const StatusPill = ({ status }) => {
  switch (status) {
    case "Delivered":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-500 text-[#050a16]">
            <FiCheck size={8} strokeWidth={3} />
          </span>
          Delivered
        </span>
      );
    case "Processing":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-blue-500 text-[#050a16]">
            <FiCheck size={8} strokeWidth={3} />
          </span>
          Processing
        </span>
      );
    case "Shipped":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/35 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-purple-500 text-white">
            <FiTruck size={8} />
          </span>
          Shipped
        </span>
      );
    case "Cancelled":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 text-white">
            <FiX size={8} strokeWidth={3} />
          </span>
          Cancelled
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          {status === "Order Confirmed" ? "Pending" : status || "Pending"}
        </span>
      );
  }
};

const CATEGORY_COLORS = [
  "#7c3aed",
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ec4899",
];

const PRODUCT_BAR_COLORS = [
  "from-[#6d28d9] to-[#8b5cf6]",
  "from-[#2563eb] to-[#3b82f6]",
  "from-[#10b981] to-[#34d399]",
  "from-[#f59e0b] to-[#fbbf24]",
  "from-[#ec4899] to-[#f472b6]",
];

const downloadCsvFile = (filename, headers, rows) => {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.join(","), ...rows.map((r) => r.map(esc).join(","))];
  const blob = new Blob([csv.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const AdminReportsPage = () => {
  const [daysRange, setDaysRange] = useState(30);
  const [customRange, setCustomRange] = useState(null);
  const [chartTab, setChartTab] = useState("sales"); // sales | orders | customers
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState({
    stats: {
      totalSales: 0,
      totalOrders: 0,
      totalCustomers: 0,
      totalProducts: 0,
      salesTrend: 0,
      ordersTrend: 0,
      customersTrend: 0,
      productsTrend: 0,
    },
    overviewSeries: [],
    salesByCategory: [],
    topSellingProducts: [],
    recentOrders: [],
    exportData: {
      recentSales: [],
      orders: [],
      customers: [],
    },
  });

  // Modals
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [salesDetailsOpen, setSalesDetailsOpen] = useState(false);
  const [customReportOpen, setCustomReportOpen] = useState(false);
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      const params = customRange
        ? { startDate: customRange.startDate, endDate: customRange.endDate }
        : { days: daysRange };
      const res = await api.get("/orders/admin/reports", { params });
      if (res.data?.data) {
        setReport(res.data.data);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load reports data.",
      );
    } finally {
      setLoading(false);
    }
  }, [daysRange, customRange]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  useEffect(() => {
    if (report.overviewSeries.length > 0) {
      setHoveredIdx(Math.floor(report.overviewSeries.length / 2));
    } else {
      setHoveredIdx(null);
    }
  }, [report.overviewSeries]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(true);
      const res = await api.patch(`/orders/admin/${orderId}/status`, {
        status: newStatus,
      });
      const updated = res.data?.data;
      if (updated) {
        setSelectedOrder(updated);
        fetchReports();
        toast.success(`Order status updated to ${newStatus}`);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update order status.",
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Separate CSV exports for Recent Sales, Orders, and Customers
  const handleExportRecentSales = () => {
    const rows = report.exportData?.recentSales || [];
    if (rows.length === 0) {
      toast.error("No recent sales to export.");
      return;
    }
    const headers = [
      "Order #",
      "Customer",
      "Email",
      "Items Count",
      "Subtotal",
      "Auto Discount",
      "Coupon Discount",
      "Delivery Fee",
      "Total Sale",
      "Payment Method",
      "Date",
    ];
    downloadCsvFile(
      `techzone-recent-sales-${new Date().toISOString().slice(0, 10)}.csv`,
      headers,
      rows.map((o) => [
        o.orderNumber,
        `${o.shippingInfo?.firstName || ""} ${o.shippingInfo?.lastName || ""}`.trim(),
        o.shippingInfo?.email || "-",
        (o.items || []).reduce((s, i) => s + Number(i.qty || 1), 0),
        o.subtotal || 0,
        o.automaticDiscount || 0,
        o.discount || 0,
        o.deliveryFee || 0,
        o.total || 0,
        o.paymentSummary?.label || o.paymentMethod || "-",
        formatShortDate(o.orderDate || o.createdAt),
      ]),
    );
    toast.success("Recent Sales exported successfully!");
  };

  const handleExportOrders = () => {
    const rows = report.exportData?.orders || [];
    if (rows.length === 0) {
      toast.error("No orders to export.");
      return;
    }
    const headers = [
      "Order #",
      "Customer",
      "Email",
      "Phone",
      "Status",
      "Payment Method",
      "Total Amount",
      "Date",
    ];
    downloadCsvFile(
      `techzone-orders-${new Date().toISOString().slice(0, 10)}.csv`,
      headers,
      rows.map((o) => [
        o.orderNumber,
        `${o.shippingInfo?.firstName || ""} ${o.shippingInfo?.lastName || ""}`.trim(),
        o.shippingInfo?.email || "-",
        o.shippingInfo?.phone || "-",
        o.status,
        o.paymentSummary?.label || o.paymentMethod || "-",
        o.total || 0,
        formatShortDate(o.orderDate || o.createdAt),
      ]),
    );
    toast.success("Orders exported successfully!");
  };

  const handleExportCustomers = () => {
    const rows = report.exportData?.customers || [];
    if (rows.length === 0) {
      toast.error("No customers to export.");
      return;
    }
    const headers = ["Name", "Email", "Phone", "Status", "Joined Date"];
    downloadCsvFile(
      `techzone-customers-${new Date().toISOString().slice(0, 10)}.csv`,
      headers,
      rows.map((c) => [
        c.name || "-",
        c.email || "-",
        c.phone || "-",
        c.isBlocked ? "Blocked" : "Active",
        formatShortDate(c.createdAt),
      ]),
    );
    toast.success("Customers exported successfully!");
  };

  const handleApplyCustomReport = (e) => {
    e.preventDefault();
    if (!customStartDate || !customEndDate) {
      toast.error("Please select both start and end dates.");
      return;
    }
    if (new Date(customEndDate) < new Date(customStartDate)) {
      toast.error("End date must be after start date.");
      return;
    }
    setCustomRange({ startDate: customStartDate, endDate: customEndDate });
    setCustomReportOpen(false);
    toast.success("Custom report generated!");
  };

  // Chart calculations
  const chartData = useMemo(() => {
    const series = report.overviewSeries || [];
    const values = series.map((item) => Number(item[chartTab] || 0));
    const maxRaw = Math.max(...values, chartTab === "sales" ? 4000 : 10);
    const step =
      chartTab === "sales"
        ? Math.max(1000, Math.ceil(maxRaw / 4 / 1000) * 1000)
        : Math.max(1, Math.ceil(maxRaw / 4));
    const yMax = step * 4;
    const yTicks = [yMax, step * 3, step * 2, step, 0];

    const W = 680;
    const H = 220;
    const padL = 48;
    const padR = 20;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const points = series.map((d, i) => {
      const val = Number(d[chartTab] || 0);
      const x =
        series.length <= 1
          ? padL + plotW / 2
          : padL + (i / (series.length - 1)) * plotW;
      const y = padT + plotH - (val / yMax) * plotH;
      return { ...d, value: val, x, y };
    });

    const linePath = buildSmoothPath(points);
    const areaPath =
      points.length > 0
        ? `${linePath} L${points[points.length - 1].x},${padT + plotH} L${points[0].x},${padT + plotH} Z`
        : "";

    return { W, H, padL, padR, padT, padB, plotH, yTicks, yMax, points, linePath, areaPath };
  }, [report.overviewSeries, chartTab]);

  // Donut chart segments
  const donutSegments = useMemo(() => {
    const cats = report.salesByCategory || [];
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return cats.map((c, idx) => {
      const pct = Number(c.percentage || 0);
      const length = (pct / 100) * circumference;
      const seg = {
        ...c,
        color: CATEGORY_COLORS[idx % CATEGORY_COLORS.length],
        dasharray: `${length} ${circumference - length}`,
        dashoffset: -offset,
      };
      offset += length;
      return seg;
    });
  }, [report.salesByCategory]);

  const maxProductRevenue = Math.max(
    ...(report.topSellingProducts || []).map((p) => Number(p.revenue || 0)),
    1,
  );

  const statCards = [
    {
      key: "sales",
      label: "Total Sales",
      value: fmt(report.stats.totalSales),
      trend: `${report.stats.salesTrend >= 0 ? "↑" : "↓"} ${Math.abs(report.stats.salesTrend)}%`,
      trendColor:
        report.stats.salesTrend >= 0 ? "text-emerald-400" : "text-rose-400",
      cardBg:
        "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30",
      iconBg:
        "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
      stroke: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.16)",
      icon: <FiShoppingBag size={20} className="text-white" />,
      path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
    },
    {
      key: "orders",
      label: "Total Orders",
      value: report.stats.totalOrders.toLocaleString(),
      trend: `${report.stats.ordersTrend >= 0 ? "↑" : "↓"} ${Math.abs(report.stats.ordersTrend)}%`,
      trendColor:
        report.stats.ordersTrend >= 0 ? "text-emerald-400" : "text-rose-400",
      cardBg:
        "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30",
      iconBg:
        "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.16)",
      icon: <FiShoppingCart size={20} className="text-white" />,
      path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
    },
    {
      key: "customers",
      label: "Total Customers",
      value: report.stats.totalCustomers.toLocaleString(),
      trend: `${report.stats.customersTrend >= 0 ? "↑" : "↓"} ${Math.abs(report.stats.customersTrend)}%`,
      trendColor:
        report.stats.customersTrend >= 0 ? "text-emerald-400" : "text-rose-400",
      cardBg:
        "from-[#0c2924]/90 via-[#0b1824] to-[#0b1123] border-emerald-500/30",
      iconBg:
        "from-[#10b981] to-[#059669] shadow-[0_0_24px_rgba(16,185,129,0.45)]",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.16)",
      icon: <FiUsers size={20} className="text-white" />,
      path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
    },
    {
      key: "products",
      label: "Total Products",
      value: report.stats.totalProducts.toLocaleString(),
      trend: `↑ ${report.stats.productsTrend}%`,
      trendColor: "text-emerald-400",
      cardBg:
        "from-[#261a10]/90 via-[#141526] to-[#0b1123] border-amber-500/30",
      iconBg:
        "from-[#f59e0b] to-[#d97706] shadow-[0_0_24px_rgba(245,158,11,0.45)]",
      stroke: "#f59e0b",
      fill: "rgba(245, 158, 11, 0.16)",
      icon: <FiBox size={20} className="text-white" />,
      path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
    },
  ];

  if (loading && report.overviewSeries.length === 0) {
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
              <FiBarChart2 size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                Reports
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                {customRange
                  ? `Custom range: ${formatShortDate(customRange.startDate)} – ${formatShortDate(customRange.endDate)}`
                  : "View detailed reports and analytics"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {customRange && (
              <button
                type="button"
                onClick={() => setCustomRange(null)}
                className="rounded-xl border border-white/10 bg-[#0b1224]/80 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Clear Custom
              </button>
            )}
            <div className="relative">
              <FiCalendar
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={daysRange}
                onChange={(e) => {
                  setCustomRange(null);
                  setDaysRange(Number(e.target.value));
                }}
                aria-label="Report time range"
                className="rounded-xl border border-white/10 bg-[#0b1224]/90 py-2.5 pl-9 pr-8 text-xs sm:text-sm font-medium text-slate-200 focus:border-[#5b47fb] focus:outline-none cursor-pointer"
              >
                <option value={7} className="bg-[#0b1224]">
                  Last 7 Days
                </option>
                <option value={30} className="bg-[#0b1224]">
                  Last 30 Days
                </option>
                <option value={90} className="bg-[#0b1224]">
                  Last 90 Days
                </option>
                <option value={365} className="bg-[#0b1224]">
                  Last 365 Days
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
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
                <p className={`mt-1.5 text-xs font-semibold ${card.trendColor}`}>
                  {card.trend}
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

      {/* Middle Row: Sales Overview Chart + Sales by Category Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Sales Overview */}
        <div className="xl:col-span-8 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                <FiBarChart2 size={16} />
              </div>
              <h2 className="text-base font-bold text-white">Sales Overview</h2>
            </div>

            <div className="inline-flex items-center rounded-xl border border-white/10 bg-[#080f20] p-1">
              {[
                { id: "sales", label: "Sales" },
                { id: "orders", label: "Orders" },
                { id: "customers", label: "Customers" },
              ].map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setChartTab(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    chartTab === tab.id
                      ? "bg-[#5b47fb] text-white shadow-[0_0_12px_rgba(91,71,251,0.55)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full">
            <svg
              viewBox={`0 0 ${chartData.W} ${chartData.H}`}
              className="w-full h-56 overflow-visible"
            >
              <defs>
                <linearGradient id="reportAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#5b47fb" stopOpacity="0" />
                </linearGradient>
              </defs>

              {chartData.yTicks.map((tick) => {
                const y =
                  chartData.padT +
                  chartData.plotH -
                  (tick / chartData.yMax) * chartData.plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={chartData.padL}
                      y1={y}
                      x2={chartData.W - chartData.padR}
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={chartData.padL - 10}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px]"
                    >
                      {formatCompactAxis(tick)}
                    </text>
                  </g>
                );
              })}

              {chartData.areaPath && (
                <path d={chartData.areaPath} fill="url(#reportAreaGrad)" />
              )}
              {chartData.linePath && (
                <path
                  d={chartData.linePath}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {hoveredIdx !== null && chartData.points[hoveredIdx] && (
                <line
                  x1={chartData.points[hoveredIdx].x}
                  y1={chartData.points[hoveredIdx].y}
                  x2={chartData.points[hoveredIdx].x}
                  y2={chartData.padT + chartData.plotH}
                  stroke="rgba(167,139,250,0.45)"
                  strokeDasharray="4 4"
                />
              )}

              {chartData.points.map((pt, idx) => {
                const active = hoveredIdx === idx;
                return (
                  <g key={`${pt.label}-${idx}`}>
                    <text
                      x={pt.x}
                      y={chartData.H - 4}
                      textAnchor="middle"
                      className="fill-slate-400 text-[10px]"
                    >
                      {pt.label}
                    </text>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={active ? 5.5 : 3.5}
                      fill={active ? "#ffffff" : "#a78bfa"}
                      stroke="#6d28d9"
                      strokeWidth={active ? 2.5 : 1.5}
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoveredIdx(idx)}
                    />
                  </g>
                );
              })}
            </svg>

            {hoveredIdx !== null && chartData.points[hoveredIdx] && (
              <div
                className="pointer-events-none absolute top-2 rounded-xl border border-[#5b47fb]/40 bg-[#0d142b]/95 px-3 py-2 text-xs shadow-xl"
                style={{
                  left: `clamp(12px, ${(chartData.points[hoveredIdx].x / chartData.W) * 100}%, calc(100% - 150px))`,
                }}
              >
                <p className="text-[11px] font-medium text-slate-300">
                  {chartData.points[hoveredIdx].fullDate}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                  {chartTab === "sales"
                    ? fmt(chartData.points[hoveredIdx].value)
                    : `${chartData.points[hoveredIdx].value} ${chartTab}`}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sales by Category */}
        <div className="xl:col-span-4 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl flex flex-col justify-between">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
              <FiPieChart size={16} />
            </div>
            <h2 className="text-base font-bold text-white">
              Sales by Category
            </h2>
          </div>

          {donutSegments.length === 0 ? (
            <div className="flex flex-1 items-center justify-center py-10 text-xs text-slate-400">
              No category sales recorded in this period.
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row xl:flex-col 2xl:flex-row items-center justify-between gap-5 my-auto">
              {/* SVG Donut */}
              <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
                <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="64"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="22"
                  />
                  {donutSegments.map((seg) => (
                    <circle
                      key={seg.category}
                      cx="80"
                      cy="80"
                      r="64"
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="22"
                      strokeDasharray={seg.dasharray}
                      strokeDashoffset={seg.dashoffset}
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <span className="text-xl font-bold text-white">
                    {donutSegments[0].percentage}%
                  </span>
                  <span className="text-[11px] text-slate-300 truncate max-w-[90px]">
                    {donutSegments[0].category}
                  </span>
                </div>
              </div>

              {/* Legend */}
              <div className="w-full space-y-2.5">
                {donutSegments.map((seg) => (
                  <div
                    key={seg.category}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                      <span className="text-slate-300 truncate">
                        {seg.category}
                      </span>
                    </div>
                    <span className="font-semibold text-white">
                      {seg.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Top Selling Products + Recent Orders + Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Top Selling Products */}
        <div className="xl:col-span-4 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                <BsTrophy size={15} />
              </div>
              <h2 className="text-base font-bold text-white">
                Top Selling Products
              </h2>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300"
            >
              View All →
            </Link>
          </div>

          <div className="space-y-3.5">
            {report.topSellingProducts.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                No product sales in this period.
              </p>
            ) : (
              report.topSellingProducts.map((prod, idx) => {
                const pct = Math.max(
                  10,
                  Math.round((Number(prod.revenue || 0) / maxProductRevenue) * 100),
                );
                return (
                  <div
                    key={prod.productId || prod.name}
                    className="flex items-center gap-3"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="h-10 w-10 shrink-0 rounded-lg border border-white/10 bg-[#080f20] object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                        <span className="truncate font-medium text-white">
                          {prod.name}
                        </span>
                        <span className="shrink-0 font-semibold text-slate-200">
                          {fmt(prod.revenue)}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${
                            PRODUCT_BAR_COLORS[idx % PRODUCT_BAR_COLORS.length]
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="xl:col-span-5 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl overflow-hidden">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                <FiShoppingCart size={15} />
              </div>
              <h2 className="text-base font-bold text-white">Recent Orders</h2>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="pb-2.5 pr-2">#</th>
                  <th className="pb-2.5 px-2">Customer</th>
                  <th className="pb-2.5 px-2">Amount</th>
                  <th className="pb-2.5 px-2">Status</th>
                  <th className="pb-2.5 pl-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {report.recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">
                      No orders found in this period.
                    </td>
                  </tr>
                ) : (
                  report.recentOrders.map((order) => (
                    <tr
                      key={order._id}
                      onClick={() => setSelectedOrder(order)}
                      className="hover:bg-white/[0.03] cursor-pointer transition-colors"
                    >
                      <td className="py-3 pr-2 font-semibold text-purple-300 whitespace-nowrap">
                        #{order.orderNumber}
                      </td>
                      <td className="py-3 px-2 text-white truncate max-w-[120px]">
                        {order.shippingInfo?.firstName}{" "}
                        {order.shippingInfo?.lastName}
                      </td>
                      <td className="py-3 px-2 font-semibold text-white whitespace-nowrap">
                        {fmt(order.total)}
                      </td>
                      <td className="py-3 px-2 whitespace-nowrap">
                        <StatusPill status={order.status} />
                      </td>
                      <td className="py-3 pl-2 text-right text-slate-400 whitespace-nowrap">
                        {formatShortDate(order.orderDate || order.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions (No Print Report option) */}
        <div className="xl:col-span-3 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                <FiZap size={15} />
              </div>
              <h2 className="text-base font-bold text-white">Quick Actions</h2>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setExportModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 py-3 px-4 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition cursor-pointer"
              >
                <FiDownload size={16} />
                Export Report
              </button>

              <button
                type="button"
                onClick={() => setSalesDetailsOpen(true)}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#101832] hover:border-purple-500/40 py-3 px-4 text-sm font-medium text-slate-200 transition cursor-pointer"
              >
                <FiEye size={16} />
                View Sales Details
              </button>

              <button
                type="button"
                onClick={() => setCustomReportOpen(true)}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#101832] hover:border-purple-500/40 py-3 px-4 text-sm font-medium text-slate-200 transition cursor-pointer"
              >
                <FiSliders size={16} />
                Generate Custom Report
              </button>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-slate-400 text-center">
            Export Recent Sales, Orders, or Customers separately in CSV format.
          </p>
        </div>
      </div>

      {/* Export Report Modal (Separate Recent Sales / Orders / Customers) */}
      {exportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setExportModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <div className="flex items-center gap-2">
                <FiDownload size={16} className="text-purple-400" />
                <h3 className="text-base font-bold">Export Report</h3>
              </div>
              <button
                type="button"
                onClick={() => setExportModalOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-400 mb-2">
                Select which dataset you would like to export separately:
              </p>

              <button
                type="button"
                onClick={handleExportRecentSales}
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#101832] hover:border-purple-500/50 px-4 py-3.5 text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                    <FiShoppingBag size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Recent Sales
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {(report.exportData?.recentSales || []).length} completed
                      sales in selected range
                    </p>
                  </div>
                </div>
                <FiDownload size={16} className="text-purple-400" />
              </button>

              <button
                type="button"
                onClick={handleExportOrders}
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#101832] hover:border-blue-500/50 px-4 py-3.5 text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                    <FiShoppingCart size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Orders</p>
                    <p className="text-[11px] text-slate-400">
                      {(report.exportData?.orders || []).length} total orders in
                      selected range
                    </p>
                  </div>
                </div>
                <FiDownload size={16} className="text-blue-400" />
              </button>

              <button
                type="button"
                onClick={handleExportCustomers}
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#101832] hover:border-emerald-500/50 px-4 py-3.5 text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                    <FiUsers size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Customers
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {(report.exportData?.customers || []).length} registered
                      customers
                    </p>
                  </div>
                </div>
                <FiDownload size={16} className="text-emerald-400" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Sales Details Modal */}
      {salesDetailsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSalesDetailsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <h3 className="text-base font-bold">
                Sales Details ({(report.exportData?.recentSales || []).length})
              </h3>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleExportRecentSales}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#5b47fb] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                >
                  <FiDownload size={13} />
                  Export Sales
                </button>
                <button
                  type="button"
                  onClick={() => setSalesDetailsOpen(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <FiX size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto dark-scrollbar p-5">
              {(report.exportData?.recentSales || []).length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-400">
                  No sales recorded for this period.
                </p>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 uppercase">
                      <th className="pb-3">Order #</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Payment</th>
                      <th className="pb-3">Total</th>
                      <th className="pb-3 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {report.exportData.recentSales.map((s) => (
                      <tr key={s._id} className="hover:bg-white/[0.02]">
                        <td className="py-3 font-semibold text-purple-300">
                          #{s.orderNumber}
                        </td>
                        <td className="py-3 text-white">
                          {s.shippingInfo?.firstName} {s.shippingInfo?.lastName}
                        </td>
                        <td className="py-3 text-slate-300">
                          {s.paymentSummary?.label || s.paymentMethod}
                        </td>
                        <td className="py-3 font-semibold text-white">
                          {fmt(s.total)}
                        </td>
                        <td className="py-3 text-right text-slate-400">
                          {formatShortDate(s.orderDate || s.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Generate Custom Report Modal */}
      {customReportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setCustomReportOpen(false)}
        >
          <form
            role="dialog"
            aria-modal="true"
            onSubmit={handleApplyCustomReport}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101832] px-5 py-4">
              <h3 className="text-base font-bold">Generate Custom Report</h3>
              <button
                type="button"
                onClick={() => setCustomReportOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Start Date
                </label>
                <input
                  type="date"
                  value={customStartDate}
                  onChange={(e) => setCustomStartDate(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-white [color-scheme:dark] focus:border-[#5b47fb] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  End Date
                </label>
                <input
                  type="date"
                  value={customEndDate}
                  onChange={(e) => setCustomEndDate(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-white [color-scheme:dark] focus:border-[#5b47fb] focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCustomReportOpen(false)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#5b47fb] hover:bg-[#4c38ec] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Generate Report
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          updatingStatus={updatingStatus}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
};

export default AdminReportsPage;
