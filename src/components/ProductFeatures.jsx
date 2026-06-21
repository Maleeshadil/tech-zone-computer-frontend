import { BsTruck } from "react-icons/bs";
import { CiCreditCard1 } from "react-icons/ci";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { LuBadgeCheck } from "react-icons/lu";

import React from "react";

const ProductFeatures = () => {
  const items = [
    {
      icon: <IoShieldCheckmarkOutline />,
      title: "100% Genuine Products",
      desc: "Quality you can trust",
    },
    {
      icon: <LuBadgeCheck />,
      title: "1 Year Warranty",
      desc: "Warranty included",
    },
    {
      icon: <BsTruck />,
      title: "Fast Delivery",
      desc: "Islandwide delivery",
    },
    {
      icon: <CiCreditCard1 />,
      title: "Secure Payments",
      desc: "100% protected",
    },
  ];
  return (
    <div className="bg-[#050F20] border border-slate-800 rounded-xl p-4 mb-6 mx-4 sm:mx-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.title}
            className={`
          flex items-center gap-4 px-4 py-2
          ${index !== items.length - 1 ? "xl:border-r xl:border-slate-800" : ""}
        `}
          >
            <div className="text-[#6d0bcf] text-2xl flex-shrink-0">
              {item.icon}
            </div>

            <div>
              <h4 className="text-white font-medium font-inter tracking-wider">{item.title}</h4>

              <p className="text-sm text-slate-400 font-cormorant">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductFeatures;
