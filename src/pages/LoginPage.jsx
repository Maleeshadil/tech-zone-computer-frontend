import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";
import { FcGoogle } from "react-icons/fc";
import { TbLockPassword } from "react-icons/tb";
import { CiLock } from "react-icons/ci";
import { BiSupport } from "react-icons/bi";
import { MdOutlineMail } from "react-icons/md";
import { BiShoppingBag } from "react-icons/bi";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login, googleLog } = useAuthContext();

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

  const handleLogin = async () => {
    try {
      const response = await login(email, password);
      // Handle successful login, e.g., redirect to dashboard or show success message
      if (response.data.data.user.isAdmin) {
        toast.success("Login successful! Redirecting to admin dashboard...");
        navigate("/admin/dashboard");
      } else {
        toast.success("Login successful! Redirecting to user dashboard...");
        navigate("/");
      }
    } catch (error) {
      // Handle login error, e.g., show error message
      console.error("Login failed:", error.response?.data?.message);
      toast.error(
        error.response.data.message || "Login failed. Please try again.",
      );
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center py-6 px-2 items-center bg-[url('/login-image-bg-1.png')] bg-cover bg-center">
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
            Welcome <span className="home-header-section-h1">Back</span>{" "}
          </h1>
          <p className="text-white text-sm font-medium mb-4 font-intern leading-relaxed">
            Login to your account and continue <br />
            shopping journey with{" "}
            <span className="home-header-section-h1">Tech Zone</span>.
          </p>
          <div className="flex flex-col justify-start gap-4">
            <div className="flex gap-3 items-center ">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <BiShoppingBag className="text-white text-xl" />
              </div>
              <div className="flex flex-col">
                <p className="text-white font-inter text-sm font-medium ">
                  Easy & Fast Shopping
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Access your account and enjoy a <br /> smooth shopping
                  experience
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <CiLock className="text-white text-2xl" />
              </div>
              <div className="flex flex-col">
                <p className="text-white font-inter text-sm font-medium ">
                  Secure & Private
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Your data 100% safe and <br /> protected with us always
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center ">
              <div className="w-10 h-10 rounded-full register-icon-bg flex items-center justify-center">
                <BiSupport className="text-white text-2xl" />
              </div>
              <div>
                <p className="text-white font-inter text-sm font-medium ">
                  24/7 Support
                </p>
                <p className="text-white/75 text-[10px] font-inter tracking-wider">
                  Our support team is always here
                  <br /> to help you
                </p>
              </div>
            </div>
            <div className="mt-64"></div>
          </div>
        </div>
      </div>
      <div className="w-[90%] lg:w-1/2 flex justify-center items-center ">
        <div className="w-full max-w-[400px] min-h-[600px] backdrop-blur-lg rounded-xl shadow-2xl flex flex-col justify-center items-center border border-[#040F21] py-8">
          <h1 className="lg:text-3xl text-2xl font-bold text-[#eeeded] mb-3 font-inter">
            Login to Your account
          </h1>
          <span className="text-white/70 lg:text-[10px] text-[8px] font-inter tracking-wider">
            Enter your credentials to access your account
          </span>
          <h1 className="lg:text-4xl text-5xl font-bold text-[#737D96] mb-4 font-cormorant">
            Sign in
          </h1>
          <p className="block w-[85%] lg:w-3/4 text-white text-xs font-medium font-inter mb-2 justify-start tracking-[1px]">
            EMAIL ADDRESS
          </p>
          <div className="w-[85%] lg:w-3/4 relative mb-6">
            <MdOutlineMail
              className="absolute left-3 top-1/2 -translate-y-1/2  text-[#737D96]"
              size={20}
            />
            <input
              type="text"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 pl-12 bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
            />
          </div>
          <p className="block w-[85%] lg:w-3/4  text-white text-xs font-medium font-inter mb-2 justify-start tracking-[1px]">
            PASSWORD
          </p>
          <div className="w-[85%] lg:w-3/4 relative">
            <TbLockPassword
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96] "
              size={20}
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 pl-12 pr-11 bg-transparent font-inter placeholder:font-inter text-sm  border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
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
          <p className=" w-[85%] lg:w-3/4 mb-6 text-sm font-cormorant font-semibold text-right text-white ">
            Forget password?{" "}
            <Link
              to="/forget-password"
              className="text-blue-700 hover:underline"
            >
              Click here
            </Link>
          </p>
          <button
            className="w-[85%] lg:w-3/4 bg-[#12223f] text-white p-3 rounded-lg hover:bg-accent-500 transition duration-300 cursor-pointer tracking-[1px]"
            onClick={handleLogin}
          >
            Sign in
          </button>
          <button
            className="w-[85%] lg:w-3/4 bg-[#eeeded] text-[#00205d] p-3 rounded-lg hover:bg-gray-200 transition duration-300 cursor-pointer mt-4 flex items-center justify-center"
            onClick={googleLogin}
          >
            <FcGoogle className="mr-2" />
            Sign in with Google
          </button>

          <p className=" w-[85%] lg:w-3/4 text-sm font-cormorant font-semibold text-center text-white mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-700 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
