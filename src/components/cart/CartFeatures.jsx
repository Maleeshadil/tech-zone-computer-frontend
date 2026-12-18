import { FiShield, FiRefreshCcw, FiLock } from "react-icons/fi";
import { BsShieldCheck } from "react-icons/bs";
import { MdOutlineVerified } from "react-icons/md";

const features = [
  {
    id: 1,
    icon: <MdOutlineVerified size={28} className="text-purple-400" />,
    title: "100% Genuine Products",
    subtitle: "Quality you can trust",
  },
  {
    id: 2,
    icon: <BsShieldCheck size={26} className="text-purple-400" />,
    title: "1 Year Warranty",
    subtitle: "On all products",
  },
  {
    id: 3,
    icon: <FiRefreshCcw size={24} className="text-purple-400" />,
    title: "7 Day Returns",
    subtitle: "Hassle free returns",
  },
  {
    id: 4,
    icon: <FiLock size={24} className="text-purple-400" />,
    title: "Secure Payments",
    subtitle: "100% protected",
  },
];

const CartFeatures = () => {
  return (
    <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
      {features.map((f) => (
        <div
          key={f.id}
          className="flex items-center gap-4 rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] px-2 py-4"
        >
          <div className="flex-shrink-0">{f.icon}</div>
          <div >
            <p className="lg:text-sm text-xs font-semibold font-inter text-white">{f.title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{f.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartFeatures;
