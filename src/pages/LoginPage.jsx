import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { GoogleLogin } from "@react-oauth/google";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login, googleLogin } = useAuthContext();

  const handleLogin = async () => {
    try {
      const response = await login(email, password);
      // Handle successful login, e.g., redirect to dashboard or show success message
      if (response.data.data.data.user.isAdmin) {
        toast.success("Login successful! Redirecting to admin dashboard...");
        navigate("/admin/dashboard");
      } else {
        toast.success("Login successful! Redirecting to user dashboard...");
        navigate("/");
      }
    } catch (error) {
      // Handle login error, e.g., show error message
      console.error("Login failed:", error.response?.data?.message);
      toast.error(error.response.data.message || "Login failed. Please try again.");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await googleLogin(credentialResponse.credential);
      if (response.data.data.data.user.isAdmin) {
        toast.success(
          "Google login successful! Redirecting to admin dashboard...",
        );
        navigate("/admin/dashboard");
      } else {
        toast.success(
          "Google login successful! Redirecting to user dashboard...",
        );
        navigate("/");
      }
    } catch (error) {
      console.error("Google login failed:", error);
      toast.error("Google login failed. Please try again.");
    }
  };

  const handleGoogleError = () => {
    toast.error("Google login failed. Please try again.");
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-[url('/login-image-bg-1.png')] bg-cover bg-center">
      <div className="w-1/2 h-full hidden lg:flex justify-center items-center flex-col"></div>
      <div className="w-1/2 flex justify-center items-center ">
        <div className="w-[400px] h-[500px] backdrop-blur-lg rounded-xl shadow-2xl flex flex-col justify-center items-center border border-[#086f8c] ">
          <h1 className="text-4xl font-bold text-[#0b83a1] mb-8 ">Sign in</h1>
          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-3/4 p-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
          />
          <p className=" w-3/4 mb-6 text-sm text-right text-white">
            Forget password?{" "}
            <Link
              to="/forgot-password"
              className="text-blue-700 hover:underline"
            >
              Click here
            </Link>
          </p>
          <button
            className="w-3/4 bg-accent text-white p-3 rounded-lg hover:bg-accent-500 transition duration-300 cursor-pointer"
            onClick={handleLogin}
          >
            Sign in
          </button>
          <div className="w-3/4 mt-4 flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              theme="outline"
              size="large"
              use_fedcm_for_prompt={false}
            />
          </div>

          <p className=" w-3/4 text-sm text-center text-white mt-6">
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
