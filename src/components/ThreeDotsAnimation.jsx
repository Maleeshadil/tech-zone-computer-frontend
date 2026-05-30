import React from 'react'

const ThreeDotsAnimation = () => {
  return (
    <div className="flex gap-2 justify-center items-center min-h-screen bg-[#00010a]">
      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
      <div
        className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
        style={{ animationDelay: "0.15s" }}
      ></div>
      <div
        className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
        style={{ animationDelay: "0.3s" }}
      ></div>
    </div>
  );
}

export default ThreeDotsAnimation