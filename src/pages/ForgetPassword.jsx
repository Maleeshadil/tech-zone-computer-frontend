import { LuSend } from "react-icons/lu";
import { CiLock } from "react-icons/ci";
import { MdOutlineMail } from "react-icons/md";
import { IoIosArrowRoundBack } from "react-icons/io";
import { AiOutlineSafety } from "react-icons/ai";
import { useState } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { validationForgetPassword } from "../validations/authValidation";
import LoadingAnimation from "../components/LoadingAnimation";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});
  
  const [loading, setLoading] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);

    // Clear error for this field when user starts typing
    setErrors((prev) => ({
      ...prev,
      email: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validationForgetPassword(email);
    if (Object.keys(validationError).length > 0) {
      setErrors(validationError);
      return;
    } else {
      setLoading(true);
      try {
        const res = await api.post("/auth/forgot-password", { email });
        setEmail("")
       
        toast.success(
          res.data.message || "Password reset link sent to your email.",
        );
      } catch (err) {
        console.error("Error" + err);
        toast.error("Failed to send reset link.");
      } finally {
        setLoading(false);
      }
    }
  };
  return (
    <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-4 py-14 relative">
      {loading && (
        <div className="absolute inset-0 bg-[#050816]/80 backdrop-blur-sm flex items-center justify-center z-50">
          <LoadingAnimation info="Sending reset link..." />
        </div>
      )}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* LEFT SIDE */}
        <div className="space-y-6 order-1 lg:order-1">
          {/* Logo */}
          <div className="w-20 h-20 rounded-2xl tz-color flex items-center justify-center text-3xl font-bold shadow-lg shadow-purple-500/30">
            TZ
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Reset Your
              <br />
              <span className="text-transparent bg-clip-text forget-password-header-h1">
                Password
              </span>
            </h1>

            <p className="mt-6 text-gray-400 text-sm font-inter leading-relaxed max-w-md">
              No worries! Enter your email address and we’ll send you a link to
              reset your password.
            </p>
          </div>

          {/* Image */}
          <img
            src="Forget.png"
            alt="Gaming PC"
            className="w-full max-w-lg hidden lg:block"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#0B1120]/80 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-2xl order-2 lg:order-2">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-[#3a2386] flex items-center justify-center">
              <CiLock className="text-white text-4xl" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center">
            <h2 className="lg:text-3xl text-2xl font-bold text-[#eeeded] mb-3 font-inter">
              Forgot Your Password?
            </h2>

            <p className="text-white/70 lg:text-[10px] text-[10px] font-inter tracking-wider leading-relaxed">
              Enter your registered email address and we’ll send you a password
              reset link.
            </p>
          </div>

          {/* Form */}
          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
            {/* Input */}
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start tracking-[3px]">
              EMAIL ADDRESS
            </p>
            <div className="relative">
              <MdOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white" />
              <input
                type="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="example@gmail.com"
                className="w-full h-12 p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}

            {/* Button */}
            <button
              className="w-full reset-link-btn hover:opacity-90 active:opacity-90 transition py-3 rounded-xl font-semibold  cursor-pointer tracking-[3px] flex items-center justify-center gap-2"
              type="submit"
            >
              <LuSend />
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10"></div>

              <span className="text-gray-400 text-sm">or</span>

              <div className="flex-1 h-px bg-white/10"></div>
            </div>

            {/* Back Button */}
            <Link
              to="/login"
              className="w-full border border-purple-500/30 text-purple-400 hover:bg-purple-500/10 active:bg-purple-500/10  transition py-3 rounded-xl font-medium cursor-pointer tracking-[3px] flex items-center justify-center gap-2"
            >
              <IoIosArrowRoundBack />
              Back to Login
            </Link>
          </form>

          {/* Footer Text */}
          <p className="text-center text-gray-500 text-[12px] mt-4">
            <span className="inline-flex items-start justify-center gap-1 ">
              <AiOutlineSafety className="flex-shrink-0 mt-0.5" />
              <span>
                For your security, this link will expire in{" "}
                <span className="text-purple-400">10 minutes</span>.
              </span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
