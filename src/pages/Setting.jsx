import { CgProfile } from "react-icons/cg";
import { FiSettings } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { IoHeadsetOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { CiLock } from "react-icons/ci";
import { CiSettings } from "react-icons/ci";
import PasswordChangeTab from "../components/PasswordChangeTab";
import BasicInfoChangeTab from "../components/BasicInfoChangeTab";
import LogoutTab from "../components/LogoutTab";
import DeleteAccountTab from "../components/DeleteAccountTab";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useState } from "react";
import { Link } from "react-router-dom";

const tabs = [
  {
    id: "basicInfo",
    label: "Basic Information",
    icon: <CgProfile size={24} />,
    description: "Manage your personal details",
  },
  {
    id: "pwd",
    label: "Change Password",
    icon: <CiLock size={24} />,
    description: "Update your password",
  },
  {
    id: "logout",
    label: "Logout",
    icon: <IoIosLogOut size={24} />,
    description: "Sign out of your account",
  },
  {
    id: "delete",
    label: "Account Delete",
    description: "Permanently delete account",
    icon: <RiDeleteBin6Line size={24} />,
    danger: true,
  },
];

const tabComponents = {
  basicInfo: <BasicInfoChangeTab />,
  pwd: <PasswordChangeTab />,
  logout: <LogoutTab />,
  delete: <DeleteAccountTab />,
};

const Setting = () => {
  const [activeTab, setActiveTab] = useState("basicInfo");
  return (
    <div className="min-h-screen bg-[#080E1F] text-white px-4 py-6 lg:py-14 ">
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-stretch min-h-[calc(100vh-6rem)]">
        {/* Left Sidebar - Desktop Only */}
        <div className="hidden lg:flex flex-col w-full lg:max-w-[300px] h-[calc(100vh-7rem)] sticky top-6 border border-white/10 rounded-xl bg-[#0B1630]">
          {/* Header */}
          <div className="flex gap-4 px-4 py-4">
            <div className="w-15 h-15 rounded-full bg-gradient-to-tr from-blue-500 to-purple-400 flex items-center justify-center text-white font-semibold">
              <CgProfile className="w-full h-full" />
            </div>

            <div className="flex flex-col justify-center font-inter leading-relaxed">
              <h3 className="text-lg font-semibold tracking-wider">
                Tech Zone User
              </h3>
              <span className="text-sm text-white/70">user@techzone.lk</span>
            </div>
          </div>

          <div className="flex-1 px-4 py-4 flex flex-col justify-between">
            <div className="flex flex-col gap-2 flex-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex gap-3 items-center text-left text-white px-4 py-3 rounded-lg transition-all duration-200 
                      ${
                        tab.danger
                          ? isActive
                            ? "bg-red-500/10"
                            : "hover:bg-red-500/10"
                          : isActive
                            ? "bg-[#1d2849] text-purple-400"
                            : "text-white hover:bg-white/5"
                      }`}
                  >
                    <div>
                      <span
                        className={`font-medium ${tab.danger ? "text-[#D81E47]" : "text-white"}`}
                      >
                        {tab.icon}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span
                        className={`font-medium ${tab.danger ? "text-[#D81E47]" : "text-white"}`}
                      >
                        {tab.label}
                      </span>
                      <span className="text-sm text-gray-400">
                        {tab.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 mt-6 border-t border-white/10">
              <div className="flex flex-col text-center items-center gap-3 bg-[#091220] p-3 rounded-xl ">
                <div className="w-12 h-12 flex justify-center items-center rounded-full bg-[#3a2386] text-[#c3bedd] flex-shrink-0">
                  <IoHeadsetOutline size={24} />
                </div>
                <div className="max-w-[220px]">
                  <p className="text-sm font-semibold text-white font-inter">
                    Need Help?
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2">
                    If you have any questions or need support, feel free to
                    contact us.
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed mt-1">
                    Our support team is available 24/7 to assist you anytime.
                  </p>
                </div>
                <Link
                  to="/contact-us"
                  className="mt-4 border border-[#1f1f68] text-[#5C2FBC] font-semibold px-6 py-2 rounded-lg hover:bg-[#2f2f7b] hover:text-[#6636e5] transition-colors duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile and Desktop Content Area */}
        <div className="flex-1 w-full flex flex-col gap-6">
          {/* 1. Profile Header - Mobile Only */}
          <div className="lg:hidden border border-white/10 rounded-xl bg-[#0B1630] p-4">
            <div className="flex gap-4">
              <div className="w-15 h-15 rounded-full bg-gradient-to-tr from-blue-500 to-purple-400 flex items-center justify-center text-white font-semibold">
                <CgProfile className="w-full h-full" />
              </div>
              <div className="flex flex-col justify-center font-inter leading-relaxed">
                <h3 className="text-lg font-semibold tracking-wider">
                  Tech Zone User
                </h3>
                <span className="text-sm text-white/70">user@techzone.lk</span>
              </div>
            </div>
          </div>

          {/* 2. Active Tab Content */}
          <div className="border border-white/10 rounded-xl bg-[#061025] flex flex-col lg:flex-1">
            <div className="px-4 py-4">
              <div className="text-center lg:text-left">
                <h1 className="lg:text-3xl text-2xl font-bold text-[#f5f5f6] font-inter tracking-wide">
                  Account{" "}
                  <span className="home-header-section-h1">Settings</span>
                </h1>
                <span className="text-sm text-gray-400 font-inter">
                  Manage your account information and security
                </span>
              </div>
            </div>
            <div className="p-4 lg:p-6 flex-1 ">{tabComponents[activeTab]}</div>
          </div>

          {/* 3. Tabs - Mobile Only */}
          <div className="lg:hidden border border-white/10 rounded-xl bg-[#0B1630] p-4">
            <div className="grid grid-cols-2 gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex gap-2 items-center justify-center text-white px-3 py-3 rounded-lg transition-all duration-200 ${
                      tab.danger
                        ? "text-[#D81E47] hover:bg-red-500/10"
                        : isActive
                          ? "bg-[#1d2849] text-purple-400"
                          : "text-white hover:bg-white/5"
                    }`}
                  >
                    <div>
                      <span
                        className={`font-medium ${tab.danger ? "text-[#D81E47]" : "text-white"}`}
                      >
                        {tab.icon}
                      </span>
                    </div>
                    <span
                      className={`font-medium text-xs ${tab.danger ? "text-[#D81E47]" : "text-white"}`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Need Help - Mobile Only */}
          <div className="lg:hidden border border-white/10 rounded-xl bg-[#0B1630] p-4">
            <div className="flex flex-col text-center items-center gap-3 bg-[#091220] p-4 rounded-xl">
              <div className="w-12 h-12 flex justify-center items-center rounded-full bg-[#3a2386] text-[#c3bedd] flex-shrink-0">
                <IoHeadsetOutline size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white font-inter">
                  Need Help?
                </p>
                <p className="text-xs text-gray-400 leading-relaxed mt-2">
                  If you have any questions or need support, feel free to
                  contact us.
                </p>
                <p className="text-xs text-gray-400 leading-relaxed mt-1">
                  Our support team is available 24/7 to assist you anytime.
                </p>
              </div>
              <Link
                to="/contact-us"
                className="mt-2 border border-[#1f1f68] text-[#5C2FBC] font-semibold px-6 py-2 rounded-lg hover:bg-[#2f2f7b] hover:text-[#6636e5] transition-colors duration-300"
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
