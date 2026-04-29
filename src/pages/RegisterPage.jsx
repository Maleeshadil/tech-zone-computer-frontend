import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../utils/api.js";
import { GoogleLogin } from "@react-oauth/google";
import { useAuthContext } from "../context/useAuthContext.js";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const { googleLogin } = useAuthContext();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    // Implement registration logic here
    console.log("Form Data:", formData);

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
      console.error("Registration failed:", error);
      toast.error("Registration failed. Please try again.");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      await googleLogin(credentialResponse.credential);
      toast.success("Google registration successful! Redirecting...");
      navigate("/user/dashboard");
    } catch (error) {
      console.error("Google registration failed:", error);
      toast.error("Google registration failed. Please try again.");
    }
  };

  const handleGoogleError = () => {
    toast.error("Google registration failed. Please try again.");
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-[url('/login-image-bg-1.png')] bg-cover bg-center">
      <div className="w-1/2 h-full hidden lg:flex justify-center items-center flex-col"></div>
      <div className="w-full lg:w-1/2 flex justify-center items-center px-4">
        <div className="w-full max-w-[400px] backdrop-blur-3xl rounded-xl shadow-2xl flex flex-col justify-center items-center border border-[#086f8c] ">
          <h1 className="text-4xl font-bold text-[#0b83a1] mb-8 mt-8">Sign up</h1>
          <input
            type="text"
            name="firstName"
            placeholder="Enter your first name"
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Enter your last name"
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
            onChange={handleChange}
          />
          <input
            type="text"
            name="email"
            placeholder="Enter your email"
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            className="w-3/4 p-3 mb-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 shadow-lg"
            onChange={handleChange}
          />
          <button
            className="w-3/4 bg-accent text-white p-3 rounded-lg hover:bg-accent-500 transition duration-300 cursor-pointer"
            onClick={handleRegister}
          >
            Sign up
          </button>
          <div className="w-3/4 mt-4 flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap={false}
              theme="outline"
              size="large"
              use_fedcm_for_prompt={false}
            />
          </div>

          <p className=" w-3/4 text-sm text-center text-white mt-6 mb-6">
            Already have an account?{" "}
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
