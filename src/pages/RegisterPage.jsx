import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";
import { FcGoogle } from "react-icons/fc";
import { TbLockPassword } from "react-icons/tb";
import { MdOutlineMail } from "react-icons/md";
import { FaRegUser } from "react-icons/fa6";
import { IoIosGift } from "react-icons/io";
import { AiOutlineSafety } from "react-icons/ai";
import { LiaShippingFastSolid } from "react-icons/lia";
import { BiSupport } from "react-icons/bi";
import { HiOutlineUsers } from "react-icons/hi";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import api from "../utils/api.js";


const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const { googleLog } = useAuthContext();

  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      // Handle successful Google login, send token to backend for verification
      const res = await googleLog(response.access_token);
      if (res.data.data.user.isAdmin) {
        toast.success("Login successful! Redirecting to admin dashboard...");
        navigate("/admin/dashboard");
      } else {
        toast.success("Login successful! Redirecting to user dashboard...");
        navigate("/");
      }
    },
    onError: (error) => {
      // Handle login failure
      toast.error(
        error.response.data.message || "Login failed. Please try again.",
      );
    },
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    // Implement registration logic here

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match. Please try again.");
      return;
    }

    try {
      // Prepare registration data
      const registrationData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      };

      // Send registration request to the backend
      await api.post("/auth/register", registrationData);

      toast.success("Registration successful! Redirecting to login page...");

      navigate("/login");
    } catch (error) {
      toast.error(
        `Registration failed. Please try again. ${error.response.data.message || ""}`,
      );
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center py-6 px-2 bg-[url('/login-image-bg-1.png')] bg-cover bg-center">
      <div className="hidden lg:flex lg:w-1/2  h-full ">
        <div className="w-full max-w-[700px] flex flex-col justify-start bg-transparent  rounded-xl shadow-2xl p-8">
          <div>
            <img
              src="/logo.png"
              alt="logo"
              className="w-[50px] h-[50px] object-contain rounded-full"
            />
          </div>
          <h1 className="text-white text-[26px] font-bold mt-4 font-inter leading-tight ">
            Join <span className="home-header-section-h1">Tech Zone</span>{" "}
            <br />
            Community Today!
          </h1>
          <p className="text-white text-sm font-medium mb-4 font-intern leading-relaxed">
            Create an account and unlock exclusive <br /> benefits, fast
            checkout, and personalized <br /> recommendations.
          </p>

          <div className="flex flex-col justify-start gap-4">
            <div className="flex gap-3 items-center ">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <IoIosGift className="text-white text-xl" />
              </div>
              <div className="flex flex-col">
                <p className="text-white font-inter text-sm font-medium ">
                  Exclusive Offers
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Get access to member only deals <br /> and discounts
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <AiOutlineSafety className="text-white text-2xl" />
              </div>
              <div className="flex flex-col">
                <p className="text-white font-inter text-sm font-medium ">
                  Secure Shopping
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Your data 100% safe with us <br /> always
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center ">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <LiaShippingFastSolid className="text-white text-2xl" />
              </div>
              <div className="flex flex-col">
                <p className="text-white font-inter text-sm font-medium ">
                  Fast Delivery
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Speed up your shopping experience with <br /> saved details
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center ">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <BiSupport className="text-white text-2xl" />
              </div>
              <div>
                <p className="text-white font-inter text-sm font-medium ">
                  Priority Support
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Get priority support from our <br /> expert team
                </p>
              </div>
            </div>
            <div className="mt-16 w-3/4 ">
              <div className="flex gap-3 items-center bg-[#030E20] px-4 py-4 border-2 border-[#040F21] rounded-lg">
                <div className="w-10 h-10 flex items-center justify-center bg-[#2d1873] rounded-full ">
                  <HiOutlineUsers className="text-white text-2xl" />
                </div>
                <div>
                  <p className="text-[#4d27c2] font-inter text-sm font-medium leading-relaxed">
                    5000 + Happy Customers
                  </p>
                  <p className="text-white/75 text-[10px] font-inter tracking-wider text-nowrap">
                    Trusted by games & professionals across Sri Lanka
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[90%] lg:w-1/2 flex justify-center items-center ">
        <div className="w-full max-w-[400px] lg:max-w-[700px] py-8 backdrop-blur-lg rounded-xl shadow-2xl flex flex-col justify-center items-center border border-[#040F21] ">
          <h1 className="lg:text-4xl text-2xl font-bold text-[#eeeded] mb-1 font-inter">
            Create Your Account
          </h1>
          <span className="text-white/70 lg:text-[12px] text-[8px] font-inter tracking-wider">
            Join <span className="home-header-section-h1">Tech Zone</span> and
            Explore the World of Technology.
          </span>
          <h1 className="lg:text-4xl text-5xl font-bold text-[#737D96] mb-4 font-cormorant">
            Sign up
          </h1>
          {/* Desktop view form */}
          <div className="hidden lg:flex flex-col items-center w-full">
            {/* Row 1 */}
            <div className="w-[85%] flex gap-4 mb-6">
              {/* First Name */}
              <div className="w-1/2">
                <p className="block text-white text-xs font-medium mb-2 tracking-[1px]">
                  FIRST NAME
                </p>

                <div className="relative">
                  <FaRegUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />

                  <input
                    type="text"
                    name="firstName"
                    placeholder="John Doe"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full h-12 p-3 pl-12 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div className="w-1/2">
                <p className="block text-white text-xs font-medium mb-2 tracking-[1px]">
                  LAST NAME
                </p>

                <div className="relative">
                  <FaRegUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />

                  <input
                    type="text"
                    name="lastName"
                    placeholder="John Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full h-12 p-3 pl-12 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="w-[85%] flex gap-4 mb-6">
              {/* Email */}
              <div className="w-1/2">
                <p className="block text-white text-xs font-medium mb-2 tracking-[1px]">
                  EMAIL ADDRESS
                </p>

                <div className="relative">
                  <MdOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />

                  <input
                    type="email"
                    name="email"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full h-12 p-3 pl-12 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="w-1/2">
                <p className="block text-white text-xs font-medium mb-2 tracking-[1px]">
                  PASSWORD
                </p>

                <div className="relative">
                  <TbLockPassword className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full h-12 p-3 pl-12 pr-11 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737D96] hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <AiOutlineEye size={20} />
                    ) : (
                      <AiOutlineEyeInvisible size={20} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="w-[85%] mb-6">
              <p className="block text-white text-xs font-medium mb-2 tracking-[1px]">
                CONFIRM PASSWORD
              </p>

              <div className="relative">
                <TbLockPassword className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] text-lg" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full h-12 p-3 pl-12 pr-11 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737D96] hover:text-white transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <AiOutlineEye size={20} />
                  ) : (
                    <AiOutlineEyeInvisible size={20} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile view form */}
          <div className="w-full lg:hidden flex flex-col items-center">
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start w-[85%] tracking-[1px]">
              FIRST NAME
            </p>
            <div className="w-[85%] relative mb-6">
              <FaRegUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />
              <input
                type="text"
                name="firstName"
                placeholder="John Doe"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full p-3 pl-12 bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
              />
            </div>
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start w-[85%] tracking-[1px]">
              LAST NAME
            </p>
            <div className="w-[85%] relative mb-6">
              <FaRegUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />
              <input
                type="text"
                name="lastName"
                placeholder="John Doe"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full p-3 pl-12 bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
              />
            </div>
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start w-[85%] tracking-[1px]">
              EMAIL ADDRESS
            </p>
            <div className="w-[85%] relative mb-6">
              <MdOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96]" />
              <input
                type="text"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 pl-10  bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
              />
            </div>
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start w-[85%] tracking-[1px]">
              PASSWORD
            </p>
            <div className="w-[85%] relative mb-6">
              <TbLockPassword className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 pl-10 pr-11 bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737D96] hover:text-white transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <AiOutlineEye size={20} />
                ) : (
                  <AiOutlineEyeInvisible size={20} />
                )}
              </button>
            </div>
            <p className="block text-white text-xs font-medium font-inter mb-2 justify-start w-[85%] tracking-[1px]">
              CONFIRM PASSWORD
            </p>
            <div className="w-[85%] relative mb-6">
              <TbLockPassword className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] size={20}" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Enter again your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full p-3 pl-10 pr-11 bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
              />
              <button
                type="button"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737D96] hover:text-white transition-colors cursor-pointer"
              >
                {showConfirmPassword ? (
                  <AiOutlineEye size={20} />
                ) : (
                  <AiOutlineEyeInvisible size={20} />
                )}
              </button>
            </div>
          </div>
          <button
            className="w-[85%] lg:w-3/4 bg-[#12223f] text-white p-3 rounded-lg hover:bg-accent-500 transition duration-300 cursor-pointer tracking-[3px]"
            onClick={handleRegister}
          >
            Sign up
          </button>
          <div className="w-[85%] lg:w-3/4 mt-4 flex justify-center items-center gap-2">
            <span className="flex-1 sm:w-12 h-[1px] bg-[#8b8d98] "></span>
            <span className="text-[#8b8d98] text-[9px] sm:text-[10px] tracking-wider whitespace-nowrap">
              or register with
            </span>
            <span className="flex-1 sm:w-12 h-[1px] bg-[#8b8d98]"></span>
          </div>
          <div className="w-[85%] lg:w-3/4 flex gap-2 justify-center mt-4">
            <input
              className="lg:appearance-none bg-transparent border border-gray-400 w-4 h-4 rounded-sm checked:bg-blue-900 "
              type="checkbox"
              name="agree"
            />
            <p className="text-white text-sm">
              By signing up, you agree to our{" "}
              <Link
                to="/terms-and-conditions"
                className="text-blue-500 hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                to="/privacy-policy"
                className="text-blue-500 hover:underline"
              >
                Privacy Policy
              </Link>
            </p>
          </div>
          <button
            className="w-3/4 bg-[#eeeded] text-[#00205d] p-3 rounded-lg hover:bg-gray-200 transition duration-300 cursor-pointer mt-4 flex items-center justify-center"
            onClick={googleLogin}
          >
            <FcGoogle className="mr-2" />
            Sign in with Google
          </button>

          <p className=" w-3/4 text-sm font-cormorant font-semibold text-center text-white mt-6">
            Already have a account?{" "}
            <Link to="/login" className="text-blue-700 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
