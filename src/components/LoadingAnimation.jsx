export default function LoadingAnimation({ info }) {
  return (
    <div className="w-full h-[300px] flex flex-col items-center justify-center gap-5">
      {/* Spinner Wrapper */}
      <div className="relative flex items-center justify-center">
        {/* Outer Ring */}
        <div className="w-20 h-20 rounded-full border-[6px] border-[#7c5cff]/20"></div>

        {/* Animated Ring */}
        <div className="absolute w-20 h-20 rounded-full border-[6px] border-[#7c5cff] border-t-transparent animate-spin"></div>

        {/* Center Glow */}
        <div className="absolute w-7 h-7 bg-[#7c5cff] rounded-full blur-md opacity-70"></div>
      </div>

      {/* Loading Text */}
      <div className="flex items-center gap-1 text-[#9ca3af] text-sm tracking-wide">
        <span className="animate-pulse">{info}</span>

        <span className="animate-bounce [animation-delay:0ms]">.</span>
        <span className="animate-bounce [animation-delay:150ms]">.</span>
        <span className="animate-bounce [animation-delay:300ms]">.</span>
      </div>
    </div>
  );
}
