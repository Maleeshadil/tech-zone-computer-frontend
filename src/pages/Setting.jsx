import { useState } from "react";
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { IoHeadsetOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { CiLock } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import PasswordChangeTab from "../components/PasswordChangeTab";
import BasicInfoChangeTab from "../components/BasicInfoChangeTab";
import LogoutTab from "../components/LogoutTab";
import DeleteAccountTab from "../components/DeleteAccountTab";
import { useAuthContext } from "../context/useAuthContext.js";

const tabs = [
  {
    id: "basicInfo",
    label: "Basic Information",
    icon: <CgProfile size={20} />,
    description: "Manage your personal details",
  },
  {
    id: "pwd",
    label: "Change Password",
    icon: <CiLock size={20} />,
    description: "Update your password",
  },
  {
    id: "logout",
    label: "Logout",
    icon: <IoIosLogOut size={20} />,
    description: "Sign out of your account",
  },
  {
    id: "delete",
    label: "Account Delete",
    description: "Permanently delete account",
    icon: <RiDeleteBin6Line size={20} />,
    danger: true,
  },
];

const tabComponents = {
  basicInfo: <BasicInfoChangeTab />,
  pwd: <PasswordChangeTab />,
  logout: <LogoutTab />,
  delete: <DeleteAccountTab />,
};

const UserProfileHeader = ({ user }) => {
  const displayName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    user?.name ||
    "Tech Zone User";
  const displayEmail = user?.email || "Not signed in";
  const hasCustomImage =
    user?.image && user.image !== "/images/default-profile.png";

  return (
    <div className="flex items-center gap-3.5">
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/15 bg-gradient-to-tr from-[#5b47fb] to-[#2563eb] flex items-center justify-center text-white shadow-[0_0_16px_rgba(91,71,251,0.35)]">
        {hasCustomImage ? (
          <img
            src={user.image}
            alt={displayName}
            className="h-full w-full object-cover"
          />
        ) : (
          <CgProfile size={22} className="text-white" />
        )}
      </div>

      <div className="min-w-0 flex-1 font-inter">
        <h3 className="truncate text-sm sm:text-base font-semibold tracking-wide text-white">
          {displayName}
        </h3>
        <span className="block truncate text-xs text-slate-400">
          {displayEmail}
        </span>
      </div>
    </div>
  );
};

const Setting = () => {
  const { user } = useAuthContext();
  const [activeTab, setActiveTab] = useState("basicInfo");

  return (
    <div className="min-h-screen bg-[#080E1F] text-white px-4 sm:px-6 py-6 lg:py-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 items-start lg:items-stretch">
        {/* Left Sidebar - Desktop Only */}
        <aside className="hidden lg:flex flex-col w-full lg:w-[300px] shrink-0 sticky top-6 rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl overflow-hidden">
          {/* Profile Header */}
          <div className="border-b border-white/10 bg-gradient-to-r from-[#0e1730] via-[#13173a] to-[#0b1224] px-5 py-4">
            <UserProfileHeader user={user} />
          </div>

          <div className="flex-1 p-4 flex flex-col justify-between gap-6">
            {/* Navigation Tabs */}
            <nav className="flex flex-col gap-1.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex gap-3 items-center text-left px-3.5 py-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                      tab.danger
                        ? isActive
                          ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                          : "border-transparent hover:bg-rose-500/10 text-rose-400"
                        : isActive
                        ? "border-[#6c63ff]/50 bg-gradient-to-r from-[#5b47fb]/20 via-[#4346e8]/15 to-[#2563eb]/15 text-white shadow-[0_0_16px_-6px_rgba(91,71,251,0.5)]"
                        : "border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        tab.danger
                          ? "bg-rose-500/15 text-rose-400"
                          : isActive
                          ? "bg-[#5b47fb]/25 text-indigo-300"
                          : "bg-white/[0.04] text-slate-400"
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold truncate ${
                          tab.danger ? "text-rose-400" : "text-white"
                        }`}
                      >
                        {tab.label}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {tab.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>

            {/* Need Help Card */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex flex-col text-center items-center gap-3 rounded-xl border border-white/10 bg-[#080f20] p-4">
                <div className="w-11 h-11 flex justify-center items-center rounded-full bg-gradient-to-br from-[#5b47fb]/30 to-[#2563eb]/20 border border-[#6c63ff]/30 text-indigo-300 shrink-0">
                  <IoHeadsetOutline size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white font-inter">
                    Need Help?
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1.5">
                    Our support team is available 24/7 to assist you anytime.
                  </p>
                </div>
                <Link
                  to="/contact-us"
                  className="w-full rounded-xl border border-[#5b47fb]/40 bg-[#5b47fb]/15 px-4 py-2 text-xs font-semibold text-indigo-300 hover:bg-[#5b47fb] hover:text-white transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile and Desktop Content Area */}
        <div className="flex-1 w-full min-w-0 flex flex-col gap-5">
          {/* 1. Profile Header - Mobile Only */}
          <div className="lg:hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0e1730] via-[#13173a] to-[#0b1224] p-4 shadow-lg">
            <UserProfileHeader user={user} />
          </div>

          {/* 2. Tabs - Mobile Only (placed above content for easy mobile navigation) */}
          <div className="lg:hidden rounded-2xl border border-white/10 bg-[#0b1224] p-3 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex gap-2 items-center justify-center px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      tab.danger
                        ? isActive
                          ? "border-rose-500/40 bg-rose-500/15 text-rose-400"
                          : "border-transparent bg-[#080f20] text-rose-400 hover:bg-rose-500/10"
                        : isActive
                        ? "border-[#6c63ff]/50 bg-gradient-to-r from-[#5b47fb]/25 to-[#2563eb]/20 text-white"
                        : "border-transparent bg-[#080f20] text-slate-300 hover:text-white"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Active Tab Content */}
          <div className="rounded-2xl border border-white/10 bg-[#0b1224] shadow-xl flex flex-col flex-1 overflow-hidden">
            <div className="border-b border-white/10 bg-gradient-to-r from-[#0e1730] via-[#111936] to-[#0b1224] px-5 sm:px-6 py-5">
              <div className="text-center lg:text-left">
                <h1 className="text-2xl lg:text-3xl font-bold text-[#f5f5f6] font-inter tracking-wide">
                  Account{" "}
                  <span className="home-header-section-h1">Settings</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 font-inter mt-1">
                  Manage your account information and security
                </p>
              </div>
            </div>
            <div className="p-4 sm:p-6 flex-1">{tabComponents[activeTab]}</div>
          </div>

          {/* 4. Need Help - Mobile Only */}
          <div className="lg:hidden rounded-2xl border border-white/10 bg-[#0b1224] p-4 shadow-lg">
            <div className="flex flex-col text-center items-center gap-3 rounded-xl border border-white/10 bg-[#080f20] p-4">
              <div className="w-11 h-11 flex justify-center items-center rounded-full bg-gradient-to-br from-[#5b47fb]/30 to-[#2563eb]/20 border border-[#6c63ff]/30 text-indigo-300 shrink-0">
                <IoHeadsetOutline size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white font-inter">
                  Need Help?
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">
                  Our support team is available 24/7 to assist you anytime.
                </p>
              </div>
              <Link
                to="/contact-us"
                className="w-full rounded-xl border border-[#5b47fb]/40 bg-[#5b47fb]/15 px-5 py-2 text-xs font-semibold text-indigo-300 hover:bg-[#5b47fb] hover:text-white transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setting;
