import React from "react";

const MobileFilterDrawer = ({ open, setOpen }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={() => setOpen(false)}
      />

      <div
        className="
        absolute
        left-0
        top-0
        h-full
        w-[300px]
        bg-[#071321]
        p-5
      "
      >
        Filters Here
      </div>
    </div>
  );
};

export default MobileFilterDrawer;
