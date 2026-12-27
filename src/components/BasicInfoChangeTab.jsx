import { useState, useRef, useEffect } from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineMail } from "react-icons/md";
import { FiCamera, FiUpload, FiCheck } from "react-icons/fi";
import { IoSaveOutline } from "react-icons/io5";
import { ValidationUserInfo } from "../validations/authValidation";
import { useAuthContext } from "../context/useAuthContext";
import { setAccessToken } from "../utils/tokenStore.js";
import mediaUpload from "../utils/mediaUpload";
import api from "../utils/api";
import toast from "react-hot-toast";

const BasicInfoChangeTab = () => {
  const { user, setUser } = useAuthContext();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    let cancelled = false;
    if (user) {
      const hasCustom =
        user.image && !String(user.image).includes("default-profile");
      setFormData({
        firstName: user.firstName || user.name || "",
        lastName: user.lastName || "",
      });
      if (hasCustom) {
        setProfileImage(user.image);
        setImagePreview(user.image);
      }
    }

    const fetchMe = async () => {
      if (!user) return;
      try {
        const res = await api.get("/auth/me");
        const me = res.data?.data;
        if (!cancelled && me) {
          setFormData({
            firstName: me.firstName || "",
            lastName: me.lastName || "",
          });
          const hasCustom =
            me.image && !String(me.image).includes("default-profile");
          setProfileImage(hasCustom ? me.image : null);
          setImagePreview(hasCustom ? me.image : null);
        }
      } catch {
        // Fallback to context user
      }
    };

    fetchMe();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2MB");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);

    try {
      setUploading(true);
      const imageUrl = await mediaUpload(file);
      setProfileImage(imageUrl);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload image. Please try again.");
      setImagePreview(profileImage);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving || uploading) return;

    const validationErrors = ValidationUserInfo(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSaving(true);
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
      };
      if (profileImage) {
        payload.image = profileImage;
      }

      const res = await api.put("/auth/me", payload);
      const data = res.data?.data;
      if (data?.accessToken) {
        setAccessToken(data.accessToken);
      }
      if (data?.user && setUser) {
        setUser(data.user);
      }

      toast.success(data?.message || "Profile updated successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // remove error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  return (
    <div className="space-y-8 backdrop-blur-lg border border-white/10 rounded-lg px-4 py-4 ">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-white/10 pb-5 ">
        <div className="w-10 h-10 rounded-2xl bg-[#5b47fb]/50 flex items-center justify-center">
          <CgProfile size={22} />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-[#f5f5f6] font-inter">
            Basic Information
          </h2>
          <span className="text-sm text-gray-400 font-inter">
            Update your personal information and profile
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Profile Picture Section */}
        <div className="flex flex-col items-center space-y-4 pr-5 border-r border-white/10">
          <h3 className="text-sm font-medium self-start font-inter tracking-[1px]">
            Profile Picture
          </h3>
          <div className="relative">
            <div className="w-40 h-40 rounded-full bg-white/70  p-1">
              <div className="w-full h-full rounded-full bg-[#1a2744] flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CgProfile size={80} className="text-gray-400" />
                )}
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/jpg"
              onChange={handleImageChange}
              className="hidden"
            />
            <button
              onClick={handleImageClick}
              disabled={uploading}
              type="button"
              className="absolute bottom-0 right-0 w-12 h-12 rounded-full bg-[#4E1ED8] hover:bg-[#4E19C5] active:bg-[#4E19C5] disabled:bg-gray-600 flex items-center justify-center transition-colors"
            >
              {uploading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <FiCamera size={20} />
              )}
            </button>
          </div>
          <p className="text-sm text-gray-400">JPG, PNG (Max 2MB)</p>
          <button
            onClick={handleImageClick}
            disabled={uploading}
            type="button"
            className="w-full px-6 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 active:bg-blue-600/10  disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <FiUpload size={18} />
            {uploading ? "Uploading..." : "Upload New Photo"}
          </button>
        </div>

        {/* Form Section */}
        <div className="flex-1 space-y-6">
          {/* First Name and Last Name */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-white font-inter font-medium mb-2 ">
                First Name <span className="text-gray-400">*</span>
              </p>
              <div className="relative">
                <CgProfile
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-12 py-3 text-white placeholder-white/10 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="min-h-[20px]">
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-white font-inter font-medium mb-2 ">
                Last Name <span className="text-gray-400">*</span>
              </p>
              <div className="relative">
                <CgProfile
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-12 py-3 text-white placeholder-white/10 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="min-h-[20px]">
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>
          </div>

          {/* Email Address */}
          <div className="space-y-2">
            <p className="text-sm text-white font-inter font-medium mb-2 ">
              Email Address
            </p>
            <div className="relative">
              <MdOutlineMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="email"
                placeholder="Email address"
                value={user?.email || ""}
                disabled
                className="w-full bg-transparent border border-white/10 rounded-lg px-12 py-3 text-white placeholder-white/10 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="flex lg:justify-end justify-center pt-4">
            <button
              onClick={handleSave}
              disabled={saving || uploading}
              type="button"
              className="px-6 py-2 bg-gradient-to-r from-[#5b47fb] via-[#4346e8] to-[#2563eb] rounded-lg font-semibold font-inter transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <IoSaveOutline size={20} />
              {uploading ? "Uploading..." : saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoChangeTab;
