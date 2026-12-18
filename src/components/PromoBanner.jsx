import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";

const PromoBanner = () => {
  return (
    <section className="bg-[#060c1a] py-12 px-4 md:px-8">
      <style>{`
        @keyframes float-parent {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes sway-tag {
          0%, 100% {
            transform: rotate(-14deg);
          }
          50% {
            transform: rotate(-9deg);
          }
        }
        @keyframes shadow-shrink {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(0.85);
            opacity: 0.2;
          }
        }
        .neon-tag-glow {
          box-shadow: 0 0 20px rgba(236, 72, 153, 0.4), inset 0 0 12px rgba(236, 72, 153, 0.2);
        }
        .neon-tag-border {
          border: 2px solid #ec4899;
        }
        .neon-text-glow {
          text-shadow: 0 0 8px rgba(236, 72, 153, 0.8), 0 0 20px rgba(236, 72, 153, 0.4);
        }
        .neon-blue-glow {
          filter: drop-shadow(0 0 6px rgba(6, 182, 212, 0.8));
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div
          className="relative overflow-hidden rounded-[24px] flex flex-col md:flex-row items-center min-h-[280px] md:min-h-[300px] p-8 md:p-12 lg:p-16 gap-8 justify-between"
          style={{
            background: "linear-gradient(135deg, #070a1e 0%, #0d1233 45%, #0d143c 75%, #07091c 100%)",
            border: "1px solid rgba(99, 102, 241, 0.25)",
            boxShadow: "0 0 80px rgba(99, 102, 241, 0.12), inset 0 0 60px rgba(67, 56, 202, 0.06)",
          }}
        >
          {/* Background glowing decorations */}
          <div
            className="absolute -left-10 -top-10 w-96 h-96 rounded-full pointer-events-none opacity-20"
            style={{
              background: "radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full pointer-events-none opacity-30"
            style={{
              background: "radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(59, 130, 246, 0.2) 50%, transparent 70%)",
            }}
          />

          {/* Left Content */}
          <div className="relative z-10 flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-inter font-extrabold text-white leading-tight mb-3">
              Upgrade Your Gaming Setup Today!
            </h2>
            <p className="text-gray-400 text-sm md:text-base font-inter max-w-lg mb-6 md:mb-8 mx-auto md:mx-0">
              Get the best deals on gaming PCs, laptops, and accessories.
            </p>
            <div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#3b82f6] text-white font-inter font-bold px-8 py-3.5 rounded-lg shadow-[0_4px_20px_rgba(37,99,235,0.45)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Shop Now
                <IoIosArrowForward size={16} />
              </Link>
            </div>
          </div>

          {/* Right Visual (Tilted Tag) */}
          <div className="relative flex-shrink-0 w-full md:w-[320px] h-[280px] flex items-center justify-center overflow-hidden">
            {/* Swaying & floating container */}
            <div
              className="relative w-[280px] h-[280px]"
              style={{
                animation: "float-parent 6s ease-in-out infinite",
              }}
            >
              {/* SVG hanging line */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* String from hanging point to tag hole */}
                <path
                  d="M 90, 30 C 90, 70 130, 95 165, 91"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="neon-blue-glow"
                />
                {/* Little screw/attachment point */}
                <circle
                  cx="90"
                  cy="30"
                  r="4"
                  fill="#1e293b"
                  stroke="#06b6d4"
                  strokeWidth="1.5"
                  className="neon-blue-glow"
                />
              </svg>

              {/* Glowing Tag */}
              <div
                className="absolute left-[95px] top-[75px] z-20 flex flex-col items-center justify-center text-center w-[140px] h-[210px] rounded-2xl bg-[#090a15] neon-tag-border neon-tag-glow"
                style={{
                  transformOrigin: "center 16px",
                  animation: "sway-tag 6s ease-in-out infinite",
                }}
              >
                {/* Tag Hole / Eyelet */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#070a1e] border border-[#ec4899] shadow-[inset_0_0_4px_rgba(255,0,127,0.5)] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                </div>

                {/* Text content inside Tag */}
                <div className="flex flex-col items-center select-none pt-2">
                  <span className="text-[10px] font-inter font-bold tracking-[3px] text-white opacity-80 uppercase mb-0.5">
                    UP TO
                  </span>
                  
                  <span className="text-[44px] md:text-[50px] font-inter font-black text-[#ec4899] neon-text-glow leading-none tracking-tighter my-1">
                    20%
                  </span>
                  
                  <span className="text-[11px] font-inter font-bold tracking-[4px] text-white uppercase mt-0.5">
                    OFF
                  </span>
                </div>
              </div>

              {/* Subtle shadow underneath the floating tag */}
              <div
                className="absolute bottom-[10px] left-[110px] w-[110px] h-[6px] rounded-full bg-black/40 blur-md pointer-events-none z-0"
                style={{
                  animation: "shadow-shrink 6s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
