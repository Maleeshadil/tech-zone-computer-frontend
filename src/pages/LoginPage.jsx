import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {useGoogleLogin } from "@react-oauth/google";
import { FcGoogle } from "react-icons/fc";


const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login, googleLog } = useAuthContext();

 const googleLogin =  useGoogleLogin({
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
    <div className="w-full h-screen flex justify-center items-center bg-[url('/login-image-bg-1.png')] bg-cover bg-center">
      <div className="w-1/2 h-full hidden lg:flex justify-center items-center flex-col"></div>
      <div className="w-1/2 flex justify-center items-center ">
        <div className="w-[400px] h-[500px] backdrop-blur-lg rounded-xl shadow-2xl flex flex-col justify-center items-center border border-[#086f8c] ">
          <h1 className="text-4xl font-bold text-[#0b83a1] mb-8 ">Sign in</h1>
          <label className="block text-white text-sm font-bold mb-2 justify-start w-3/4">
            Email
          </label>
          <input
            type="text"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
          />
          <label className="block text-white text-sm font-bold mb-2 justify-start w-3/4">
            Password
          </label>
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
          <button className="w-3/4 bg-white text-accent p-3 rounded-lg hover:bg-gray-200 transition duration-300 cursor-pointer mt-4 flex items-center justify-center"
          onClick={googleLogin}>
            <FcGoogle className="mr-2" />
            Sign in with Google
          </button>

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
