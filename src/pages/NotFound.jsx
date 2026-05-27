import { Link } from "react-router-dom";
import { BiHome, BiArrowBack } from "react-icons/bi";
import { IoIosArrowForward } from "react-icons/io";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#00010a] text-[#f5f5f6] flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto px-4 text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-[120px] md:text-[200px] font-bold font-inter leading-none">
            <span className="home-header-section-h1">404</span>
          </h1>
        </div>

        {/* Badge */}
        <div className="mb-6">
          <span className="text-sm font-inter bg-blue-900/40 text-blue-400 px-4 py-2 rounded-full border border-blue-500/30">
            Page Not Found
          </span>
        </div>

        {/* Main Message */}
        <h2 className="text-3xl md:text-5xl font-bold font-inter leading-tight mb-4">
          Oops! This page has gone
          <br />
          <span className="home-header-section-h1">offline</span>
        </h2>

        <p className="text-gray-400 text-base md:text-lg font-inter leading-relaxed mb-8 max-w-2xl mx-auto">
          The page you're looking for doesn't exist or has been moved. 
          <br />
          Let's get you back to exploring our amazing tech products.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            to="/"
            className="flex items-center gap-2 home-shop-now-btn-bg text-white px-6 py-3 rounded-lg text-base font-inter font-medium tracking-[1px] hover:opacity-90 transition-opacity"
          >
            <BiHome size={20} />
            Back to Home
          </Link>

          <Link
            to="/products"
            className="flex items-center gap-2 border border-white/20 text-white px-6 py-3 rounded-lg text-base font-inter font-medium tracking-[1px] hover:bg-white/5 transition-colors"
          >
            Browse Products
            <IoIosArrowForward size={20} />
          </Link>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-300 max-w-2xl mx-auto">
          <Link
            to="/"
            className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
          >
            <h3 className="font-bold text-white mb-1">Home</h3>
            <p className="font-inter tracking-wider">Main page</p>
          </Link>

          <Link
            to="/products"
            className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
          >
            <h3 className="font-bold text-white mb-1">Products</h3>
            <p className="font-inter tracking-wider">Shop now</p>
          </Link>

          <Link
            to="/contact-us"
            className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
          >
            <h3 className="font-bold text-white mb-1">Contact</h3>
            <p className="font-inter tracking-wider">Get help</p>
          </Link>

          <Link
            to="/cart"
            className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
          >
            <h3 className="font-bold text-white mb-1">Cart</h3>
            <p className="font-inter tracking-wider">Your items</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;