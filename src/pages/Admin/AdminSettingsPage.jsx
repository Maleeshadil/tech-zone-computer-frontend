import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  FiSettings,
  FiRefreshCw,
  FiSave,
  FiHome,
  FiPhone,
  FiTruck,
  FiCreditCard,
  FiShoppingCart,
  FiStar,
  FiBell,
  FiShield,
  FiImage,
  FiUpload,
  FiSliders,
  FiMail,
} from "react-icons/fi";
import api from "../../utils/api.js";
import ThreeDotsAnimation from "../../components/ThreeDotsAnimation.jsx";
import { useStoreSettings } from "../../context/useStoreSettings.js";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#5b47fb] focus:outline-none transition-colors disabled:opacity-55 disabled:cursor-not-allowed";
const labelClass = "block text-xs font-medium text-slate-300 mb-1.5";

const ToggleSwitch = ({ checked, onChange, label, description, disabled = false }) => (
  <div className="flex items-center justify-between gap-4 py-1.5">
    <div className="min-w-0">
      <p className="text-xs sm:text-sm font-medium text-slate-200">{label}</p>
      {description && (
        <p className="text-[11px] text-slate-400 mt-0.5">{description}</p>
      )}
    </div>
    <button
      type="button"
      role="switch"
      disabled={disabled}
      aria-checked={Boolean(checked)}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        disabled ? "opacity-55 cursor-not-allowed" : "cursor-pointer"
      } ${checked ? "bg-[#6d28d9]" : "bg-slate-700"}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  </div>
);

const SETTINGS_MENU = [
  {
    id: "general",
    label: "General Settings",
    sub: "Store information and details",
    icon: <FiHome size={16} />,
    iconBg: "from-[#6d28d9] to-[#4f46e5]",
  },
  {
    id: "contact",
    label: "Contact Information",
    sub: "Phone, email, address etc.",
    icon: <FiPhone size={16} />,
    iconBg: "from-[#2563eb] to-[#1d4ed8]",
  },
  {
    id: "shipping",
    label: "Shipping Settings",
    sub: "Delivery options and rates",
    icon: <FiTruck size={16} />,
    iconBg: "from-[#10b981] to-[#059669]",
  },
  {
    id: "payment",
    label: "Payment Settings",
    sub: "Payment methods and options",
    icon: <FiCreditCard size={16} />,
    iconBg: "from-[#f59e0b] to-[#d97706]",
  },
  {
    id: "orders",
    label: "Order Settings",
    sub: "Order rules and policies",
    icon: <FiShoppingCart size={16} />,
    iconBg: "from-[#7c3aed] to-[#6366f1]",
  },
  {
    id: "reviews",
    label: "Review Settings",
    sub: "Review approval and rules",
    icon: <FiStar size={16} />,
    iconBg: "from-[#0ea5e9] to-[#2563eb]",
  },
  {
    id: "notifications",
    label: "Notification Settings",
    sub: "Email and system notifications",
    icon: <FiBell size={16} />,
    iconBg: "from-[#ec4899] to-[#db2777]",
  },
  {
    id: "security",
    label: "Security Settings",
    sub: "Password and access control",
    icon: <FiShield size={16} />,
    iconBg: "from-[#ea580c] to-[#c2410c]",
  },
];

const AdminSettingsPage = () => {
  const { refreshSettings } = useStoreSettings();
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(null);
  const [savedSnapshot, setSavedSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await api.get("/settings/admin");
      if (res.data?.data) {
        setSettings(res.data.data);
        setSavedSnapshot(res.data.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load settings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const updateSection = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...(prev?.[section] || {}),
        [field]: value,
      },
    }));
  };

  const handleImageUpload = (field) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      toast.error("Please choose an image smaller than 1 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateSection("general", field, String(reader.result || ""));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAll = async () => {
    if (!settings || saving) return;
    try {
      setSaving(true);
      const res = await api.put("/settings/admin", settings);
      if (res.data?.data) {
        setSettings(res.data.data);
        setSavedSnapshot(res.data.data);
      }
      await refreshSettings();
      toast.success("All settings saved successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetChanges = () => {
    if (savedSnapshot) {
      setSettings(savedSnapshot);
      toast.success("Unsaved changes reverted");
    }
  };

  if (loading || !settings) {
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
              <FiSettings size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                Settings
              </h1>
              <p className="text-sm text-slate-300/80 mt-0.5">
                Manage your store settings and configurations
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleResetChanges}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1224]/90 hover:border-purple-500/40 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 transition cursor-pointer"
            >
              <FiRefreshCw size={15} />
              Reset Changes
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveAll}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] hover:brightness-110 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(91,71,251,0.65)] transition cursor-pointer disabled:opacity-60"
            >
              <FiSave size={15} />
              {saving ? "Saving..." : "Save All Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout: Left Settings Menu + Right Content */}
      <div className="grid grid-cols-1 xl:grid-cols-[275px_minmax(0,1fr)] gap-5 items-stretch">
        {/* Left Settings Menu */}
        <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-3 shadow-xl flex flex-col justify-between gap-1.5">
          {SETTINGS_MENU.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-[#5b47fb] to-[#6d28d9] text-white shadow-[0_6px_18px_-6px_rgba(91,71,251,0.6)]"
                    : "hover:bg-white/[0.04] text-slate-300"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${
                    active ? "from-white/20 to-white/10" : item.iconBg
                  } text-white`}
                >
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {item.label}
                  </p>
                  <p
                    className={`text-[11px] truncate ${
                      active ? "text-indigo-100" : "text-slate-400"
                    }`}
                  >
                    {item.sub}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Panel */}
        <div className="min-w-0 flex flex-col">
          {activeTab === "general" && (
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              {/* Left column inside General: Store Info */}
              <div className="flex flex-col gap-4">
                {/* Store Information */}
                <div className="flex-1 flex flex-col rounded-2xl border border-white/10 bg-[#0b1224] p-4 sm:p-5 shadow-xl space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                      <FiHome size={16} />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-white">
                        Store Information
                      </h2>
                      <p className="text-xs text-slate-400">
                        Basic information about your store
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-4">
                    <div>
                      <label className={labelClass}>Store Name</label>
                      <input
                        type="text"
                        value={settings.general?.storeName || ""}
                        onChange={(e) =>
                          updateSection("general", "storeName", e.target.value)
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Store Tagline</label>
                      <input
                        type="text"
                        value={settings.general?.storeTagline || ""}
                        onChange={(e) =>
                          updateSection(
                            "general",
                            "storeTagline",
                            e.target.value,
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Store Description</label>
                      <textarea
                        rows={3}
                        value={settings.general?.storeDescription || ""}
                        onChange={(e) =>
                          updateSection(
                            "general",
                            "storeDescription",
                            e.target.value,
                          )
                        }
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Store Email</label>
                      <div className="relative">
                        <FiMail
                          size={14}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="email"
                          value={settings.general?.storeEmail || ""}
                          onChange={(e) =>
                            updateSection(
                              "general",
                              "storeEmail",
                              e.target.value,
                            )
                          }
                          className={`${inputClass} pl-9`}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Store Phone</label>
                      <div className="relative">
                        <FiPhone
                          size={14}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="text"
                          value={settings.general?.storePhone || ""}
                          onChange={(e) =>
                            updateSection(
                              "general",
                              "storePhone",
                              e.target.value,
                            )
                          }
                          className={`${inputClass} pl-9`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column inside General: Store Logo & Favicon + Store Preferences */}
              <div className="flex flex-col gap-5">
                {/* Store Logo & Favicon */}
                <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl space-y-4">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                      <FiImage size={16} />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-white">
                        Store Logo &amp; Favicon
                      </h2>
                      <p className="text-xs text-slate-400">
                        Upload your store logo and favicon
                      </p>
                    </div>
                  </div>

                  {/* Store Logo */}
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="min-w-[110px]">
                      <p className="text-xs font-semibold text-white">
                        Store Logo
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Recommended: PNG, 400×120px
                      </p>
                    </div>

                    <div className="flex h-16 w-36 items-center justify-center rounded-xl border border-white/10 bg-[#080f20] p-2 overflow-hidden">
                      {settings.general?.storeLogo ? (
                        <img
                          src={settings.general.storeLogo}
                          alt="Store Logo"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-[11px] text-slate-500">
                          No Logo
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5b47fb] hover:bg-[#4c38ec] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer">
                        <FiUpload size={12} />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload("storeLogo")}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection("general", "storeLogo", "")
                        }
                        className="rounded-lg border border-white/10 bg-[#080f20] px-3 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Favicon */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-[110px]">
                      <p className="text-xs font-semibold text-white">
                        Favicon
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Recommended: PNG, 32×32px
                      </p>
                    </div>

                    <div className="flex h-16 w-36 items-center justify-center rounded-xl border border-white/10 bg-[#080f20] p-2 overflow-hidden">
                      {settings.general?.favicon ? (
                        <img
                          src={settings.general.favicon}
                          alt="Favicon"
                          className="h-9 w-9 object-contain"
                        />
                      ) : (
                        <span className="text-[11px] text-slate-500">
                          No Favicon
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5b47fb] hover:bg-[#4c38ec] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer">
                        <FiUpload size={12} />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload("favicon")}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => updateSection("general", "favicon", "")}
                        className="rounded-lg border border-white/10 bg-[#080f20] px-3 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* Store Preferences */}
                <div className="flex-1 rounded-2xl border border-white/10 bg-[#0b1224] p-5 shadow-xl space-y-3">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-3.5 mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                      <FiSliders size={16} />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-white">
                        Store Preferences
                      </h2>
                      <p className="text-xs text-slate-400">
                        Configure general store preferences
                      </p>
                    </div>
                  </div>

                  <ToggleSwitch
                    label="Allow Customer Registration"
                    checked={settings.preferences?.allowCustomerRegistration}
                    onChange={(v) =>
                      updateSection(
                        "preferences",
                        "allowCustomerRegistration",
                        v,
                      )
                    }
                  />
                  <ToggleSwitch
                    label="Allow Guest Checkout"
                    checked={settings.preferences?.allowGuestCheckout}
                    onChange={(v) =>
                      updateSection("preferences", "allowGuestCheckout", v)
                    }
                  />
                  <ToggleSwitch
                    label="Show Product Stock"
                    checked={settings.preferences?.showProductStock}
                    onChange={(v) =>
                      updateSection("preferences", "showProductStock", v)
                    }
                  />
                  <ToggleSwitch
                    label="Enable Product Reviews"
                    checked={settings.preferences?.enableProductReviews}
                    onChange={(v) =>
                      updateSection("preferences", "enableProductReviews", v)
                    }
                  />
                  <ToggleSwitch
                    label="Require Review Approval"
                    checked={settings.preferences?.requireReviewApproval}
                    onChange={(v) =>
                      updateSection("preferences", "requireReviewApproval", v)
                    }
                  />
                  <ToggleSwitch
                    label="Maintenance Mode"
                    checked={settings.preferences?.maintenanceMode}
                    onChange={(v) =>
                      updateSection("preferences", "maintenanceMode", v)
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                  <FiPhone size={16} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Contact Information
                  </h2>
                  <p className="text-xs text-slate-400">
                    Manage store address, phone numbers, and social links
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Street Address</label>
                  <input
                    type="text"
                    value={settings.contact?.streetAddress || ""}
                    onChange={(e) =>
                      updateSection("contact", "streetAddress", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input
                    type="text"
                    value={settings.contact?.city || ""}
                    onChange={(e) =>
                      updateSection("contact", "city", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>District</label>
                  <input
                    type="text"
                    value={settings.contact?.district || ""}
                    onChange={(e) =>
                      updateSection("contact", "district", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input
                    type="text"
                    value={settings.contact?.postalCode || ""}
                    onChange={(e) =>
                      updateSection("contact", "postalCode", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Support Email</label>
                  <input
                    type="email"
                    value={settings.contact?.supportEmail || ""}
                    onChange={(e) =>
                      updateSection("contact", "supportEmail", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Sales Email</label>
                  <input
                    type="email"
                    value={settings.contact?.salesEmail || ""}
                    onChange={(e) =>
                      updateSection("contact", "salesEmail", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Hotline</label>
                  <input
                    type="text"
                    value={settings.contact?.hotline || ""}
                    onChange={(e) =>
                      updateSection("contact", "hotline", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>WhatsApp Number</label>
                  <input
                    type="text"
                    value={settings.contact?.whatsapp || ""}
                    onChange={(e) =>
                      updateSection("contact", "whatsapp", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Working Hours</label>
                  <input
                    type="text"
                    value={settings.contact?.workingHours || ""}
                    onChange={(e) =>
                      updateSection("contact", "workingHours", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                  <FiTruck size={16} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Shipping Settings
                  </h2>
                  <p className="text-xs text-slate-400">
                    Configure delivery methods, fees, and estimated timelines
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Standard Delivery */}
                <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-3">
                  <ToggleSwitch
                    label="Standard Delivery"
                    checked={settings.shipping?.standardEnabled}
                    onChange={(v) =>
                      updateSection("shipping", "standardEnabled", v)
                    }
                  />
                  <div>
                    <label className={labelClass}>Fee (Rs.)</label>
                    <input
                      type="number"
                      min="0"
                      value={settings.shipping?.standardFee ?? 0}
                      onChange={(e) =>
                        updateSection(
                          "shipping",
                          "standardFee",
                          Number(e.target.value),
                        )
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Estimated Delivery</label>
                    <input
                      type="text"
                      value={settings.shipping?.standardEta || ""}
                      onChange={(e) =>
                        updateSection("shipping", "standardEta", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Express Delivery */}
                <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-3">
                  <ToggleSwitch
                    label="Express Delivery"
                    checked={settings.shipping?.expressEnabled}
                    onChange={(v) =>
                      updateSection("shipping", "expressEnabled", v)
                    }
                  />
                  <div>
                    <label className={labelClass}>Fee (Rs.)</label>
                    <input
                      type="number"
                      min="0"
                      value={settings.shipping?.expressFee ?? 0}
                      onChange={(e) =>
                        updateSection(
                          "shipping",
                          "expressFee",
                          Number(e.target.value),
                        )
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Estimated Delivery</label>
                    <input
                      type="text"
                      value={settings.shipping?.expressEta || ""}
                      onChange={(e) =>
                        updateSection("shipping", "expressEta", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-3">
                <ToggleSwitch
                  label="Enable Free Shipping Threshold"
                  description="Waive standard delivery fee for orders above the minimum amount"
                  checked={settings.shipping?.freeShippingEnabled}
                  onChange={(v) =>
                    updateSection("shipping", "freeShippingEnabled", v)
                  }
                />
                <div>
                  <label className={labelClass}>
                    Minimum Order for Free Shipping (Rs.)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={settings.shipping?.freeShippingThreshold ?? 0}
                    onChange={(e) =>
                      updateSection(
                        "shipping",
                        "freeShippingThreshold",
                        Number(e.target.value),
                      )
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "payment" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                  <FiCreditCard size={16} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Payment Settings
                  </h2>
                  <p className="text-xs text-slate-400">
                    Enable payment methods and configure bank transfer details
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-2">
                <ToggleSwitch
                  label="Credit / Debit Card"
                  checked={settings.payment?.cardEnabled}
                  onChange={(v) => updateSection("payment", "cardEnabled", v)}
                />
                <ToggleSwitch
                  label="eZ Cash"
                  checked={settings.payment?.ezcashEnabled}
                  onChange={(v) =>
                    updateSection("payment", "ezcashEnabled", v)
                  }
                />
                <ToggleSwitch
                  label="Bank Transfer"
                  checked={settings.payment?.bankTransferEnabled}
                  onChange={(v) =>
                    updateSection("payment", "bankTransferEnabled", v)
                  }
                />
                <ToggleSwitch
                  label="Cash on Delivery (COD)"
                  checked={settings.payment?.codEnabled}
                  onChange={(v) => updateSection("payment", "codEnabled", v)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Bank Name</label>
                  <input
                    type="text"
                    value={settings.payment?.bankName || ""}
                    onChange={(e) =>
                      updateSection("payment", "bankName", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Account Name</label>
                  <input
                    type="text"
                    value={settings.payment?.accountName || ""}
                    onChange={(e) =>
                      updateSection("payment", "accountName", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Account Number</label>
                  <input
                    type="text"
                    value={settings.payment?.accountNumber || ""}
                    onChange={(e) =>
                      updateSection("payment", "accountNumber", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Branch</label>
                  <input
                    type="text"
                    value={settings.payment?.bankBranch || ""}
                    onChange={(e) =>
                      updateSection("payment", "bankBranch", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5b47fb]/20 text-purple-300">
                  <FiShoppingCart size={16} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Order Settings
                  </h2>
                  <p className="text-xs text-slate-400">
                    Configure order numbering, minimums, and return policies
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Order Prefix</label>
                  <input
                    type="text"
                    value={settings.orders?.orderPrefix || "TZ"}
                    onChange={(e) =>
                      updateSection("orders", "orderPrefix", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Minimum Order Amount (Rs.)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={settings.orders?.minimumOrderAmount ?? 0}
                    onChange={(e) =>
                      updateSection(
                        "orders",
                        "minimumOrderAmount",
                        Number(e.target.value),
                      )
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Return Window (Days)</label>
                  <input
                    type="number"
                    min="0"
                    value={settings.orders?.returnWindowDays ?? 7}
                    onChange={(e) =>
                      updateSection(
                        "orders",
                        "returnWindowDays",
                        Number(e.target.value),
                      )
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-2">
                <ToggleSwitch
                  label="Allow Order Cancellation"
                  description="Customers can request cancellation while order is pending"
                  checked={settings.orders?.allowOrderCancellation}
                  onChange={(v) =>
                    updateSection("orders", "allowOrderCancellation", v)
                  }
                />
                <ToggleSwitch
                  label="Send Order Confirmation Email"
                  description="Automatically email order summary to customer and store"
                  checked={settings.orders?.sendOrderConfirmationEmail}
                  onChange={(v) =>
                    updateSection("orders", "sendOrderConfirmationEmail", v)
                  }
                />
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
                    <FiStar size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Review Settings
                    </h2>
                    <p className="text-xs text-slate-400">
                      Default system review rules (locked)
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-[#080f20] px-3 py-1 text-[11px] font-semibold text-slate-300">
                  Default Settings (Read-only)
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-2">
                <ToggleSwitch
                  disabled
                  label="Enable Product Reviews"
                  checked={settings.reviews?.enableProductReviews}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="Enable Store Reviews"
                  checked={settings.reviews?.enableStoreReviews}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="Require Admin Approval"
                  checked={settings.reviews?.requireApproval}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="Verified Buyers Only (Product Reviews)"
                  checked={settings.reviews?.verifiedBuyersOnly}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="Allow Customer Edit & Delete"
                  checked={settings.reviews?.allowCustomerEditDelete}
                  onChange={() => {}}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    Review Request Email Min Days (After Delivery)
                  </label>
                  <input
                    type="number"
                    disabled
                    value={settings.reviews?.requestEmailMinDays ?? 3}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Review Request Email Max Days (After Delivery)
                  </label>
                  <input
                    type="number"
                    disabled
                    value={settings.reviews?.requestEmailMaxDays ?? 7}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/20 text-pink-300">
                    <FiBell size={16} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Notification Settings
                    </h2>
                    <p className="text-xs text-slate-400">
                      Only Admin Alert Email can be changed
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-2">
                <ToggleSwitch
                  disabled
                  label="Admin Order Alert"
                  checked={settings.notifications?.adminOrderAlert}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="New Customer Alert"
                  checked={settings.notifications?.newCustomerAlert}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="Low Stock Alert"
                  checked={settings.notifications?.lowStockAlert}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="New Review Alert"
                  checked={settings.notifications?.newReviewAlert}
                  onChange={() => {}}
                />
                <ToggleSwitch
                  disabled
                  label="Newsletter Welcome Email"
                  checked={settings.notifications?.newsletterWelcomeEmail}
                  onChange={() => {}}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Admin Alert Email</label>
                  <input
                    type="email"
                    value={settings.notifications?.adminAlertEmail || ""}
                    onChange={(e) =>
                      updateSection(
                        "notifications",
                        "adminAlertEmail",
                        e.target.value,
                      )
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Low Stock Threshold</label>
                  <input
                    type="number"
                    disabled
                    value={settings.notifications?.lowStockThreshold ?? 10}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-5 md:p-6 shadow-xl space-y-5">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/20 text-orange-300">
                  <FiShield size={16} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Security Settings
                  </h2>
                  <p className="text-xs text-slate-400">
                    Access control, verification, and session security
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080f20] p-4 space-y-2">
                <ToggleSwitch
                  label="Require Email Verification"
                  description="Require customers to verify email before full account access"
                  checked={settings.security?.requireEmailVerification}
                  onChange={(v) =>
                    updateSection("security", "requireEmailVerification", v)
                  }
                />
                <ToggleSwitch
                  label="Two-Factor Security Notice"
                  description="Show security reminder on admin sign-in"
                  checked={settings.security?.twoFactorNotice}
                  onChange={(v) =>
                    updateSection("security", "twoFactorNotice", v)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Session Timeout (Minutes)</label>
                <input
                  type="number"
                  min="15"
                  value={settings.security?.sessionTimeoutMinutes ?? 120}
                  onChange={(e) =>
                    updateSection(
                      "security",
                      "sessionTimeoutMinutes",
                      Number(e.target.value),
                    )
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettingsPage;
