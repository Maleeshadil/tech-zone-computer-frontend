import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiShoppingCart,
  FiDollarSign,
  FiUsers,
  FiBox,
  FiCalendar,
  FiBarChart2,
  FiZap,
  FiBell,
  FiAlertCircle,
  FiCheck,
  FiTruck,
  FiX,
} from "react-icons/fi";
import { BsTrophy } from "react-icons/bs";
import api from "../../utils/api.js";
import { useAuthContext } from "../../context/useAuthContext.js";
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

// Build smooth cubic bezier SVG path from points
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

const AdminDashboard = () => {
  const { user } = useAuthContext();

  const [daysRange, setDaysRange] = useState(30);
  const [salesDays, setSalesDays] = useState(7);
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState({
    stats: {
      totalOrders: 0,
      totalRevenue: 0,
      totalCustomers: 0,
      totalProducts: 0,
      ordersTrend: 0,
      revenueTrend: 0,
    },
    salesSeries: [],
    recentOrders: [],
    topSellingProducts: [],
    stockAlerts: [],
  });

  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/orders/admin/dashboard", {
        params: { days: daysRange, salesDays },
      });
      if (res.data?.data) {
        setDashboard(res.data.data);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load dashboard data.",
      );
    } finally {
      setLoading(false);
    }
  }, [daysRange, salesDays]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  useEffect(() => {
    const handleRefresh = () => fetchDashboard();
    window.addEventListener("admin-orders-updated", handleRefresh);
    return () => window.removeEventListener("admin-orders-updated", handleRefresh);
  }, [fetchDashboard]);

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(true);
      const res = await api.patch(`/orders/admin/${orderId}/status`, {
        status: newStatus,
      });
      if (selectedOrder?._id === orderId && res.data?.data) {
        setSelectedOrder(res.data.data);
      }
      toast.success(`Order updated to ${newStatus}`);
      fetchDashboard();
      window.dispatchEvent(new Event("admin-orders-updated"));
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update order status.",
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Chart calculations
  const chartData = useMemo(() => {
    const series = dashboard.salesSeries || [];
    const width = 620;
    const height = 210;
    const padLeft = 48;
    const padRight = 18;
    const padTop = 24;
    const padBottom = 28;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    const rawMax = Math.max(...series.map((s) => s.revenue), 0);
    const maxVal = rawMax > 0 ? Math.ceil(rawMax / 50000) * 50000 : 200000;

    const points = series.map((item, idx) => {
      const x =
        series.length > 1
          ? padLeft + (idx / (series.length - 1)) * plotW
          : padLeft + plotW / 2;
      const y = padTop + plotH - (item.revenue / maxVal) * plotH;
      return { ...item, x, y };
    });

    const linePath = buildSmoothPath(points);
    const areaPath =
      points.length > 0
        ? `${linePath} L${points[points.length - 1].x},${padTop + plotH} L${points[0].x},${padTop + plotH} Z`
        : "";

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
      val: Math.round(maxVal * ratio),
      y: padTop + plotH - ratio * plotH,
    }));

    // Default active point = highest revenue point
    let peakIdx = 0;
    points.forEach((p, idx) => {
      if (p.revenue >= (points[peakIdx]?.revenue ?? 0)) {
        peakIdx = idx;
      }
    });

    return {
      width,
      height,
      padTop,
      plotH,
      points,
      linePath,
      areaPath,
      yTicks,
      peakIdx,
    };
  }, [dashboard.salesSeries]);

  const activePointIdx =
    hoveredIdx !== null && chartData.points[hoveredIdx]
      ? hoveredIdx
      : chartData.peakIdx;
  const activePoint = chartData.points[activePointIdx];

  const maxSold = Math.max(
    ...(dashboard.topSellingProducts || []).map((p) => p.sold || 0),
    1,
  );

  const statCards = [
    {
      label: "Total Orders",
      value: dashboard.stats.totalOrders,
      trend: `${dashboard.stats.ordersTrend >= 0 ? "↑" : "↓"} ${Math.abs(dashboard.stats.ordersTrend)}%`,
      trendPositive: dashboard.stats.ordersTrend >= 0,
      cardBg: "from-[#17123a]/90 via-[#0e152d] to-[#0b1123] border-[#4f3cec]/30",
      iconBg: "from-[#6d28d9] to-[#4f46e5] shadow-[0_0_24px_rgba(109,40,217,0.5)]",
      stroke: "#7c3aed",
      fill: "rgba(124, 58, 237, 0.16)",
      icon: <FiShoppingCart size={20} className="text-white" />,
      path: "M0,34 C20,32 32,22 50,24 C68,26 78,12 96,15 C112,18 124,4 140,6",
    },
    {
      label: "Total Revenue",
      value: fmt(dashboard.stats.totalRevenue),
      trend: `${dashboard.stats.revenueTrend >= 0 ? "↑" : "↓"} ${Math.abs(dashboard.stats.revenueTrend)}%`,
      trendPositive: dashboard.stats.revenueTrend >= 0,
      cardBg: "from-[#0e203d]/90 via-[#0c162b] to-[#0b1123] border-blue-500/30",
      iconBg: "from-[#2563eb] to-[#1d4ed8] shadow-[0_0_24px_rgba(37,99,235,0.5)]",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.16)",
      icon: <FiDollarSign size={20} className="text-white" />,
      path: "M0,32 C22,30 34,26 52,20 C70,15 86,18 104,11 C120,6 130,5 140,3",
    },
    {
      label: "Total Customers",
      value: Number(dashboard.stats.totalCustomers || 0).toLocaleString(),
      trend: "Registered",
      trendPositive: true,
      cardBg: "from-[#0c2924]/90 via-[#0b1824] to-[#0b1123] border-emerald-500/30",
      iconBg: "from-[#10b981] to-[#059669] shadow-[0_0_24px_rgba(16,185,129,0.45)]",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.16)",
      icon: <FiUsers size={20} className="text-white" />,
      path: "M0,34 C18,30 35,28 52,22 C72,16 88,20 106,12 C122,6 132,8 140,4",
    },
    {
      label: "Total Products",
      value: dashboard.stats.totalProducts,
      trend: "In Catalog",
      trendPositive: true,
      cardBg: "from-[#2a1226]/90 via-[#151326] to-[#0b1123] border-rose-500/30",
      iconBg: "from-[#ec4899] to-[#db2777] shadow-[0_0_24px_rgba(236,72,153,0.45)]",
      stroke: "#ec4899",
      fill: "rgba(236, 72, 153, 0.16)",
      icon: <FiBox size={20} className="text-white" />,
      path: "M0,34 C20,33 38,24 56,26 C74,28 92,16 110,18 C126,19 134,8 140,5",
    },
  ];

  if (loading && dashboard.recentOrders.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ThreeDotsAnimation />
      </div>
    );
  }

  return (
    <div className="w-full text-white space-y-5 pb-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0c1328] via-[#13173a] to-[#0c1328] px-6 py-5 shadow-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-96 rounded-full bg-[#5b47fb]/20 blur-3xl"
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {user?.name || "Admin"}!
            </h1>
            <p className="text-sm text-slate-300/80 mt-1">
              Here&apos;s what&apos;s happening with your store today. 👋
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0a1022]/90 px-3.5 py-2 self-start sm:self-auto">
            <FiCalendar size={15} className="text-slate-400" />
            <select
              aria-label="Dashboard date range"
              value={daysRange}
              onChange={(e) => setDaysRange(Number(e.target.value))}
              className="bg-transparent text-xs sm:text-sm font-medium text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value={7} className="bg-[#0a1022]">
                Last 7 Days
              </option>
              <option value={30} className="bg-[#0a1022]">
                Last 30 Days
              </option>
              <option value={90} className="bg-[#0a1022]">
                Last 90 Days
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-300 ${card.cardBg}`}
          >
            <div className="relative z-10 flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${card.iconBg}`}
              >
                {card.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-300">
                  {card.label}
                </p>
                <p className="mt-1 text-xl sm:text-2xl font-bold text-white truncate">
                  {card.value}
                </p>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    card.trendPositive ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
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

      {/* Middle Row: Sales Overview + Recent Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Sales Overview */}
        <div className="xl:col-span-7 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <FiBarChart2 size={18} className="text-blue-400" />
              <h2 className="text-base font-bold text-white">Sales Overview</h2>
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#080e1d] p-1">
              {[7, 30, 90].map((d) => (
                <button
                  type="button"
                  key={d}
                  onClick={() => setSalesDays(d)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    salesDays === d
                      ? "bg-[#5b47fb] text-white shadow-[0_0_12px_rgba(91,71,251,0.55)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {d}D
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full">
            {activePoint && (
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-xl border border-purple-500/40 bg-[#121936]/95 px-3 py-1.5 shadow-xl backdrop-blur-md"
                style={{
                  left: `${(activePoint.x / chartData.width) * 100}%`,
                  top: "4px",
                }}
              >
                <p className="text-xs font-bold text-white whitespace-nowrap">
                  {fmt(activePoint.revenue)}
                </p>
                <p className="text-[10px] text-purple-300 whitespace-nowrap">
                  &bull; {activePoint.fullDate}
                </p>
              </div>
            )}

            <svg
              viewBox={`0 0 ${chartData.width} ${chartData.height}`}
              className="w-full h-56 overflow-visible"
            >
              <defs>
                <linearGradient id="salesAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6c5ce7" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#6c5ce7" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines + Y Labels */}
              {chartData.yTicks.map((t) => (
                <g key={t.val}>
                  <line
                    x1="48"
                    y1={t.y}
                    x2={chartData.width - 18}
                    y2={t.y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="40"
                    y={t.y + 4}
                    textAnchor="end"
                    className="fill-slate-400 text-[11px]"
                  >
                    {formatCompactAxis(t.val)}
                  </text>
                </g>
              ))}

              {/* Area + Smooth Line */}
              {chartData.areaPath && (
                <path d={chartData.areaPath} fill="url(#salesAreaGrad)" />
              )}
              {chartData.linePath && (
                <path
                  d={chartData.linePath}
                  fill="none"
                  stroke="#7c5dfa"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {/* Active Point Vertical Guide */}
              {activePoint && (
                <line
                  x1={activePoint.x}
                  y1={activePoint.y}
                  x2={activePoint.x}
                  y2={chartData.padTop + chartData.plotH}
                  stroke="rgba(167,139,250,0.5)"
                  strokeDasharray="3 3"
                />
              )}

              {/* Data Points + X Axis Labels */}
              {chartData.points.map((pt, idx) => {
                const isActive = idx === activePointIdx;
                return (
                  <g key={`${pt.label}-${idx}`}>
                    <text
                      x={pt.x}
                      y={chartData.height - 6}
                      textAnchor="middle"
                      className="fill-slate-400 text-[11px]"
                    >
                      {pt.label}
                    </text>

                    {isActive && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="8"
                        fill="rgba(124, 93, 250, 0.3)"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? "4.5" : "3.5"}
                      fill={isActive ? "#c4b5fd" : "#7c5dfa"}
                      stroke="#0b1224"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="14"
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="xl:col-span-5 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FiZap size={17} className="text-purple-400" />
              <h2 className="text-base font-bold text-white">Recent Orders</h2>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full min-w-[460px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 px-2">Customer</th>
                  <th className="py-2.5 px-2">Amount</th>
                  <th className="py-2.5 px-2">Status</th>
                  <th className="py-2.5 pl-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {dashboard.recentOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-slate-400"
                    >
                      No orders yet.
                    </td>
                  </tr>
                ) : (
                  dashboard.recentOrders.map((order) => {
                    const customerName =
                      `${order.shippingInfo?.firstName || ""} ${order.shippingInfo?.lastName || ""}`.trim() ||
                      "Customer";

                    return (
                      <tr
                        key={order._id}
                        onClick={() => setSelectedOrder(order)}
                        className="hover:bg-white/[0.03] transition-colors cursor-pointer"
                      >
                        <td className="py-3 pr-3 font-semibold text-slate-200 whitespace-nowrap">
                          #{order.orderNumber}
                        </td>
                        <td className="py-3 px-2 text-slate-200 truncate max-w-[120px]">
                          {customerName}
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
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Selling Products + Stock Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Top Selling Products */}
        <div className="xl:col-span-7 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BsTrophy size={17} className="text-amber-400" />
              <h2 className="text-base font-bold text-white">
                Top Selling Products
              </h2>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
            >
              View All &rarr;
            </Link>
          </div>

          {dashboard.topSellingProducts.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              No product sales data yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {dashboard.topSellingProducts.map((prod, idx) => {
                const progressPct = Math.max(
                  8,
                  Math.round(((prod.sold || 0) / maxSold) * 100),
                );
                return (
                  <div
                    key={`${prod.productId || idx}-${idx}`}
                    className="flex flex-col rounded-xl border border-white/10 bg-[#0f172e] p-3.5 hover:border-purple-500/40 transition"
                  >
                    <div className="flex h-24 w-full items-center justify-center rounded-lg bg-[#080f20] p-2 mb-3">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <p className="text-xs font-semibold text-white line-clamp-2 min-h-[2rem]">
                      {prod.name}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {prod.sold} sold
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5b47fb] to-[#8b5cf6]"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Stock Alerts */}
        <div className="xl:col-span-5 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FiBell size={17} className="text-purple-400" />
              <h2 className="text-base font-bold text-white">Stock Alerts</h2>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="space-y-3 flex-1">
            {dashboard.stockAlerts.length === 0 ? (
              <div className="flex h-full min-h-[160px] items-center justify-center rounded-xl border border-white/5 bg-[#0f172e]/60 p-6 text-center">
                <p className="text-xs text-slate-400">
                  All products have healthy stock levels.
                </p>
              </div>
            ) : (
              dashboard.stockAlerts.map((prod) => {
                const isCritical = !prod.isAvailable || prod.stock <= 5;
                return (
                  <Link
                    key={prod._id}
                    to={`/admin/edit-product/${prod.productId}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0f172e] p-3 hover:border-purple-500/40 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#080f20] border border-white/10 p-1">
                        <img
                          src={prod.images?.[0] || "/images/default-product-01.png"}
                          alt={prod.name}
                          className="max-h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {prod.name}
                        </p>
                        <p
                          className={`text-xs mt-0.5 font-medium ${
                            isCritical ? "text-rose-400" : "text-amber-400"
                          }`}
                        >
                          {prod.stock <= 0 || !prod.isAvailable
                            ? "Out of stock!"
                            : `Only ${prod.stock} left in stock!`}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        isCritical
                          ? "bg-rose-500/20 text-rose-400"
                          : "bg-amber-500/20 text-amber-400"
                      }`}
                    >
                      <FiAlertCircle size={14} />
                    </span>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Order Details Modal when clicking a Recent Order */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          updatingStatus={updatingStatus}
          onUpdateStatus={handleUpdateOrderStatus}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
