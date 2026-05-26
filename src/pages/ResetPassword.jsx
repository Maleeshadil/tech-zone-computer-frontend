import { LuSend } from "react-icons/lu";
import { CiLock } from "react-icons/ci";
import { MdOutlineMail } from "react-icons/md";
import { IoIosArrowRoundBack } from "react-icons/io";
import { AiOutlineSafety } from "react-icons/ai";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useState, useEffect } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { validationResetPassword } from "../validations/authValidation";
import { useParams, useNavigate } from "react-router-dom";
import LoadingAnimation from "../components/LoadingAnimation";

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [passwordStrength, setPasswordStrength] = useState("");

  const [errors, setErrors] = useState({});

  const { token } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [resetting, setResetting] = useState(false);

  const [validToken, setValidToken] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  //Verify token on page load
  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await api.get(`/auth/verify-reset-token/${token}`);

        if (res.data.success) {
          setValidToken(true);
        }
      } catch (error) {
        const code = error.response?.data?.code;

        if (code === "TOKEN_EXPIRED") {
          navigate("/reset-expired");
        }

        if (code === "INVALID_TOKEN") {
          navigate("/invalid-reset-link");
        }
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [token, navigate]);

  //Password strength check
  const checkPasswordStrength = (pwd) => {
    if (!pwd) return "";
    if (pwd.length < 6) return "Weak";
    if (pwd.length >= 6 && pwd.length < 10) return "Medium";
    if (
      pwd.length >= 10 &&
      /[A-Z]/.test(pwd) &&
      /[0-9]/.test(pwd) &&
      /[^A-Za-z0-9]/.test(pwd)
    )
      return "Strong";
    return "Medium";
  };

  //Input handle change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    if (name === "password") {
      setPasswordStrength(checkPasswordStrength(value));
    }
  };

  //Reset password
  const resetPasswordHandler = async (e) => {
    e.preventDefault();

    const validationErrors = validationResetPassword(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    } else {
      setResetting(true);
      try {
        const res = await api.put(`/auth/reset-password/${token}`, {
          password: formData.password,
        });
        setFormData({
          password: "",
          confirmPassword: "",
        });

        navigate("/login");

        toast.success(res.data.message || "Password reset successful");
      } catch (err) {
        const code = err.response?.data?.code;

        if (code === "TOKEN_EXPIRED") {
          navigate("/reset-expired");
        }

        if (code === "INVALID_TOKEN") {
          navigate("/invalid-reset-link");
        }

        toast.error(err.response?.data?.message || "Failed to reset password");
      } finally {
        setResetting(false);
      }
    }
  };

  //If Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center text-white">
        <LoadingAnimation info=" Verifying reset link..." />
      </div>
    );
  }

  // Prevent form rendering
  if (!validToken) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-4 py-14 relative">
      {resetting && (
        <div className="absolute inset-0 bg-[#050816]/80 backdrop-blur-sm flex items-center justify-center z-50">
          <LoadingAnimation info="Resetting password..." />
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

            <p className="mt-6 text-gray-400 text-sm font-intern leading-relaxed max-w-md">
              Your new password must be different from previous used passwords.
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
              Create New Password
            </h2>

            <p className="text-white/70 lg:text-[10px] text-[10px] font-inter tracking-wider leading-relaxed">
              Please enter your new password below. Make sure it's strong and
              secure.
            </p>
          </div>

          {/* Form */}
          <form className="mt-10 space-y-6 " onSubmit={resetPasswordHandler}>
            {/* Input */}
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start tracking-[3px]">
              New Password
            </p>
            <div className="relative">
              <MdOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handlePasswordChange}
                placeholder="Enter your new password"
                className="w-full h-12 p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={20} />
                ) : (
                  <AiOutlineEye size={20} />
                )}
              </button>
            </div>
            {/* Password Strength */}
            {passwordStrength && !formData.confirmPassword && (
              <div className="mt-2">
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-xs text-white/70">Password Strength:</p>

                  <span
                    className={`text-xs font-medium ${
                      passwordStrength === "Weak"
                        ? "text-red-500"
                        : passwordStrength === "Medium"
                          ? "text-yellow-400"
                          : "text-green-400"
                    }`}
                  >
                    {passwordStrength}
                  </span>
                </div>

                {/* Progress Bars */}
                <div className="flex gap-2">
                  <div
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength === "Weak" ||
                      passwordStrength === "Medium" ||
                      passwordStrength === "Strong"
                        ? "bg-red-500"
                        : "bg-white/10"
                    }`}
                  ></div>

                  <div
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength === "Medium" ||
                      passwordStrength === "Strong"
                        ? "bg-yellow-400"
                        : "bg-white/10"
                    }`}
                  ></div>

                  <div
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength === "Strong"
                        ? "bg-green-400"
                        : "bg-white/10"
                    }`}
                  ></div>
                </div>
              </div>
            )}

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}

            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start tracking-[3px]">
              Confirm New Password
            </p>
            <div className="relative">
              <MdOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm you password"
                className="w-full h-12 p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
              >
                {showConfirmPassword ? (
                  <AiOutlineEyeInvisible size={20} />
                ) : (
                  <AiOutlineEye size={20} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirmPassword}
              </p>
            )}

            {/* Button */}
            <button
              className="w-full reset-link-btn hover:opacity-90 active:opacity-90 transition py-3 rounded-xl font-semibold  cursor-pointer tracking-[3px] flex items-center justify-center gap-2"
              type="submit"
            >
              <LuSend />
              { resetting ? "Resetting..." : "Reset Password"}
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

export default ResetPassword;
