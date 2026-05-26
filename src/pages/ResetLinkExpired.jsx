import { useNavigate } from "react-router-dom";
import { FcExpired } from "react-icons/fc";

const ResetLinkExpired = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#00010a] px-4">
      <div className="bg-[#070f1f] p-8 rounded-xl shadow-md text-center max-w-md w-full border border-white/10">
        <div className="text-5xl mb-4 flex justify-center">
          <FcExpired />
        </div>

        <h1 className="text-2xl font-bold mb-2 text-[#f5f5f6] font-inter">Link Expired</h1>

        <p className="text-gray-400 mb-6 font-inter leading-relaxed">
          Your password reset link has expired. Please request a
          new reset link.
        </p>

        <button
          onClick={() => navigate("/forget-password")}
          className="home-shop-now-btn-bg text-white px-5 py-2 rounded-lg w-full mb-3 hover:opacity-90 transition-opacity tracking-wider"
        >
          Request New Link
        </button>

        <button
          onClick={() => navigate("/login")}
          className="border border-white/20 text-white px-5 py-2 rounded-lg w-full hover:bg-white/5 transition-colors tracking-wider"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ResetLinkExpired;
