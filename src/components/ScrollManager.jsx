import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";

const ScrollManager = () => {
  const { pathname } = useLocation();
  const [showButton, setShowButton] = useState(false);

  // Route change scroll
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  // Show button on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {showButton && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="group fixed bottom-24 right-5 lg:bottom-6 lg:right-6 z-50"
        >
          {/* Pulse Ring */}
          <span className="absolute inset-0 rounded-full bg-[#7c5cff] opacity-30 animate-ping"></span>

          {/* Main Button */}
          <div
            className="
      relative flex items-center justify-center
      h-14 w-14
      rounded-full
      bg-gradient-to-br from-[#7c5cff] to-[#5b34d6]
      text-white
      border border-white/10
      shadow-[0_8px_25px_rgba(124,92,255,0.45)]
      backdrop-blur-md
      transition-all duration-300 ease-out
      group-hover:scale-110
      group-hover:-translate-y-1
      group-hover:shadow-[0_14px_35px_rgba(124,92,255,0.6)]
      active:scale-95
    "
          >
            {/* Glow Layer */}
            <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

            {/* Arrow Icon */}
            <FaArrowUp
              size={18}
              className="
        relative z-10
        transition-transform duration-300
        group-hover:-translate-y-0.5
      "
            />
          </div>

          {/* Tooltip */}
          <div
            className="
      absolute right-16 top-1/2 -translate-y-1/2
      whitespace-nowrap
      rounded-lg
      bg-neutral-900 px-3 py-2
      text-sm font-medium text-white
      opacity-0 invisible
      transition-all duration-300
      group-hover:opacity-100
      group-hover:visible
      shadow-lg
    "
          >
            Back to top
          </div>
        </button>
      )}
    </>
  );
};

export default ScrollManager;
