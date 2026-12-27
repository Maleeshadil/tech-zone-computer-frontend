import { CiLock } from "react-icons/ci";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { CiCircleCheck } from "react-icons/ci";
import { useState } from "react";
import { validatePasswordChange } from "../validations/authValidation";
import api from "../utils/api";
import toast from "react-hot-toast";

const PasswordChangeTab = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState({});
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    //clear error message
    setError((prevState) => ({
      ...prevState,
      [name]: "",
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const validationError = validatePasswordChange(formData);

    if (Object.keys(validationError).length > 0) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.put("/auth/change-password", formData);
      toast.success(res.data.message || "Password updated successfully");
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update password. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 backdrop-blur-lg border border-white/10 rounded-lg px-4 py-4">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-white/10 pb-5 ">
        <div className="w-10 h-10 rounded-2xl bg-[#5b47fb]/50 flex items-center justify-center">
          <CiLock size={22} />
        </div>
        <div>
          <h2 className=" font-semibold text-[#f5f5f6] font-inter">
            Change Password
          </h2>
          <span className="text-sm text-gray-400 font-inter">
            Update your password to keep your account secure
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form Section */}
        <div className="flex-1 space-y-6">
          {/* First Name and Last Name */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="space-y-2">
              <p className="text-sm text-white font-inter font-medium mb-2 ">
                Current Password <span className="text-gray-400">*</span>
              </p>
              <div className="relative">
                <CiLock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  name="currentPassword"
                  value={formData.currentPassword}
                  placeholder="Current password"
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-12 py-3 text-white font-inter placeholder:text-white/10 placeholder:font-inter text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                >
                  {showCurrentPassword ? (
                    <AiOutlineEye size={20} />
                  ) : (
                    <AiOutlineEyeInvisible size={20} />
                  )}
                </button>
              </div>
              <div className="min-h-[20px]">
                {error.currentPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {error.currentPassword}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-white font-inter font-medium mb-2 ">
                New Password <span className="text-gray-400">*</span>
              </p>
              <div className="relative">
                <CiLock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  placeholder="New password"
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-12 py-3 text-white font-inter placeholder:text-white/10 placeholder:font-inter text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                >
                  {showNewPassword ? (
                    <AiOutlineEye size={20} />
                  ) : (
                    <AiOutlineEyeInvisible size={20} />
                  )}
                </button>
              </div>
              <div className="min-h-[20px]">
                {error.newPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {error.newPassword}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-white font-inter font-medium mb-2 ">
                Confirm New Password <span className="text-gray-400">*</span>
              </p>
              <div className="relative">
                <CiLock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  placeholder="Confirm new password"
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-12 py-3 text-white font-inter placeholder:text-white/10 placeholder:font-inter text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
                >
                  {showConfirmPassword ? (
                    <AiOutlineEye size={20} />
                  ) : (
                    <AiOutlineEyeInvisible size={20} />
                  )}
                </button>
              </div>
              <div className="min-h-[20px]">
                {error.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {error.confirmPassword}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Password Requirements */}
          <div className=" inline-flex flex-wrap gap-3 border border-white/10 px-3 py-3 rounded-xl bg-[#0C162E] ">
            <div className="flex items-center gap-2">
              <CiCircleCheck
                size={20}
                className="text-[#17C55C] drop-shadow-[0_0_8px_rgba(3,142,57,0.9)]"
              />
              <span className="text-[#B8C1CD] text-xs sm:text-sm font-inter">
                At least 8 characters
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CiCircleCheck
                size={20}
                className="text-[#17C55C] drop-shadow-[0_0_8px_rgba(3,142,57,0.9)]"
              />
              <span className="text-[#B8C1CD] text-xs sm:text-sm font-inter">
                At least one uppercase letter
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CiCircleCheck
                size={20}
                className="text-[#17C55C] drop-shadow-[0_0_8px_rgba(3,142,57,0.9)]"
              />
              <span className="text-[#B8C1CD] text-xs sm:text-sm font-inter">
                At least one lowercase letter
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CiCircleCheck
                size={20}
                className="text-[#17C55C] drop-shadow-[0_0_8px_rgba(3,142,57,0.9)]"
              />
              <span className="text-[#B8C1CD] text-xs sm:text-sm font-inter">
                At least one number
              </span>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex lg:justify-end justify-center  pt-4">
            <button
              className="px-6 py-2 reset-link-btn rounded-lg font-medium font-inter transition-all flex items-center gap-2"
              onClick={handleUpdate}
            >
              <CiLock size={20} />
              Update Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordChangeTab;
