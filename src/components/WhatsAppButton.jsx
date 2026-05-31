import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/94771234567"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        group fixed 
        bottom-40 right-5
        lg:bottom-6 lg:left-6 lg:right-auto
        z-50
      "
    >
      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-green-500 opacity-40 animate-ping"></span>

      {/* Main Button */}
      <div
        className="
          relative flex items-center justify-center
          h-14 w-14
          rounded-full
          bg-gradient-to-br from-green-500 to-green-600
          text-white
          shadow-[0_8px_25px_rgba(34,197,94,0.45)]
          border border-white/20
          transition-all duration-300 ease-out
          group-hover:scale-110
          group-hover:shadow-[0_12px_35px_rgba(34,197,94,0.6)]
          active:scale-95
        "
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

        {/* Icon */}
        <FaWhatsapp size={28} className="relative z-10 drop-shadow-sm" />
      </div>

      {/* Tooltip */}
      <div
        className="
          absolute right-16 lg:left-16 lg:right-auto
          top-1/2 -translate-y-1/2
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
        Chat with us
      </div>
    </a>
  );
};

export default WhatsAppButton;
