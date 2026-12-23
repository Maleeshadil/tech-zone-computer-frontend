import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiSearch, FiBell, FiChevronDown, FiCheck, FiShoppingBag, FiClock } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import api from "../utils/api.js";
import { useAuthContext } from "../context/useAuthContext.js";

const formatPrice = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

const formatRelativeTime = (dateValue) => {
  if (!dateValue) return "";
  const diffMs = Date.now() - new Date(dateValue).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const AdminTopBar = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loadingNotifs, setLoadingNotifs] = useState(false);

  const dropdownRef = useRef(null);

  const fetchNotifications = useCallback(async (silent = true) => {
    try {
      if (!silent) setLoadingNotifs(true);
      const res = await api.get("/orders/admin/notifications");
      const data = res.data?.data;
      setNotifications(data?.notifications || []);
      setUnreadCount(data?.unreadCount || 0);
    } catch (error) {
      console.error("Failed to fetch admin order notifications:", error);
    } finally {
      if (!silent) setLoadingNotifs(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications(false);

    const interval = setInterval(() => {
      fetchNotifications(true);
    }, 10000);

    const handleFocus = () => fetchNotifications(true);
    const handleCustomUpdate = () => fetchNotifications(true);

    window.addEventListener("focus", handleFocus);
    window.addEventListener("admin-orders-updated", handleCustomUpdate);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("admin-orders-updated", handleCustomUpdate);
    };
  }, [fetchNotifications]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get("search");
    if (location.pathname === "/admin/orders" && urlSearch !== null) {
      setSearchTerm(urlSearch);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };

    if (notifOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    navigate(
      trimmed
        ? `/admin/orders?search=${encodeURIComponent(trimmed)}`
        : "/admin/orders",
    );
  };

  const handleNotificationClick = async (notif) => {
    if (!notif.adminRead) {
      setNotifications((prev) =>
        prev.map((item) =>
          item._id === notif._id ? { ...item, adminRead: true } : item,
        ),
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      try {
        await api.patch(`/orders/admin/${notif._id}/read`);
      } catch (error) {
        console.error("Failed to mark notification as read:", error);
      }
    }

    setNotifOpen(false);
    navigate(`/admin/orders?view=${notif._id}`, {
      state: { openOrderId: notif._id, ts: Date.now() },
    });
  };

  const handleMarkAllRead = async () => {
    if (unreadCount === 0) return;
    setNotifications((prev) => prev.map((item) => ({ ...item, adminRead: true })));
    setUnreadCount(0);
    try {
      await api.patch("/orders/admin/notifications/read-all");
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
      fetchNotifications(true);
    }
  };

  return (
    <header className="sticky top-0 z-20 mb-4 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#081022]/90 px-4 py-3 backdrop-blur-md">
      {/* Search Bar (left-padded on mobile so sidebar toggle button does not overlap) */}
      <form
        onSubmit={handleSearchSubmit}
        className="relative flex-1 max-w-md pl-11 lg:pl-0"
      >
        <FiSearch
          size={16}
          className="pointer-events-none absolute left-14 lg:left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search orders, customers..."
          className="w-full rounded-xl border border-white/10 bg-[#0d162c] py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-[#5b47fb] focus:outline-none transition-colors"
        />
      </form>

      {/* Right Controls: Notification Bell + Admin Chip */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            aria-label="Order notifications"
            onClick={() => {
              const next = !notifOpen;
              setNotifOpen(next);
              if (next) fetchNotifications(true);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0d162c] text-slate-200 hover:border-[#6c63ff]/60 hover:text-white transition cursor-pointer"
          >
            <FiBell size={19} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#6d28d9] px-1 text-[11px] font-bold text-white shadow-[0_0_12px_rgba(109,40,217,0.75)]">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2.5 w-[310px] sm:w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)] z-50">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0f1830] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-[#6d28d9]/25 border border-[#6d28d9]/50 px-2 py-0.5 text-[11px] font-semibold text-purple-300">
                      {unreadCount} new
                    </span>
                  )}
                </div>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="flex items-center gap-1 text-xs font-medium text-purple-400 hover:text-purple-300 transition cursor-pointer"
                  >
                    <FiCheck size={13} />
                    Mark all read
                  </button>
                )}
              </div>

              {/* Scrollable Notification List */}
              <div className="max-h-[340px] overflow-y-auto overscroll-contain dark-scrollbar divide-y divide-white/5">
                {loadingNotifs && notifications.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-400">
                    Loading notifications...
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="py-10 px-4 text-center">
                    <FiBell className="mx-auto text-slate-500 mb-2" size={24} />
                    <p className="text-sm font-medium text-slate-300">
                      No order notifications yet
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      New customer orders will appear here.
                    </p>
                  </div>
                ) : (
                  notifications.map((notif) => {
                    const customerName = `${notif.shippingInfo?.firstName || ""} ${notif.shippingInfo?.lastName || ""}`.trim() || "Customer";
                    const itemCount = (notif.items || []).reduce(
                      (sum, item) => sum + (item.qty || 1),
                      0,
                    );
                    const isUnread = !notif.adminRead;

                    return (
                      <button
                        type="button"
                        key={notif._id}
                        onClick={() => handleNotificationClick(notif)}
                        className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition cursor-pointer ${
                          isUnread
                            ? "bg-[#5b47fb]/10 hover:bg-[#5b47fb]/20"
                            : "hover:bg-white/[0.04]"
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                            isUnread
                              ? "border-purple-500/50 bg-purple-600/25 text-purple-300"
                              : "border-white/10 bg-[#131d36] text-slate-400"
                          }`}
                        >
                          <FiShoppingBag size={16} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-semibold text-white">
                              {customerName}
                            </p>
                            <span className="flex items-center gap-1 shrink-0 text-[11px] text-slate-400">
                              <FiClock size={11} />
                              {formatRelativeTime(notif.createdAt || notif.orderDate)}
                            </span>
                          </div>

                          <p className="mt-0.5 text-xs text-slate-300">
                            Placed order{" "}
                            <span className="font-semibold text-purple-300">
                              #{notif.orderNumber}
                            </span>{" "}
                            &bull; {itemCount} {itemCount === 1 ? "item" : "items"}
                          </p>

                          <div className="mt-1.5 flex items-center justify-between">
                            <span className="text-xs font-semibold text-emerald-400">
                              {formatPrice(notif.total)}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              Click to view order
                            </span>
                          </div>
                        </div>

                        {isUnread && (
                          <span
                            aria-label="Unread notification"
                            className="mt-2 h-2 w-2 shrink-0 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.9)]"
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-white/10 bg-[#0f1830] px-4 py-2.5 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    navigate("/admin/orders");
                  }}
                  className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition cursor-pointer"
                >
                  View all orders &rarr;
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile Chip */}
        <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0d162c] px-2.5 py-1.5">
          {user?.image ? (
            <img
              src={user.image}
              alt={user.name || "Admin"}
              referrerPolicy="no-referrer"
              className="h-7 w-7 rounded-full object-cover border border-white/15"
            />
          ) : (
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 text-white">
              <CgProfile size={18} />
            </div>
          )}
          <span className="hidden sm:inline text-sm font-medium text-slate-200">
            {user?.name || "Admin"}
          </span>
          <FiChevronDown size={14} className="hidden sm:inline text-slate-400" />
        </div>
      </div>
    </header>
  );
};

export default AdminTopBar;
