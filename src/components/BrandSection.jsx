import { BsShieldCheck } from "react-icons/bs";
import { FiAward, FiTruck, FiHeadphones } from "react-icons/fi";
import {
  SiAsus,
  SiAcer,
  SiHp,
  SiDell,
  SiLenovo,
  SiMsi,
  SiIntel,
  SiAmd,
  SiNvidia,
  SiSamsung,
} from "react-icons/si";

const BRAND_ITEMS = [
  {
    name: "ASUS",
    render: () => (
      <div className="flex flex-col items-center justify-center leading-none">
        <SiAsus className="text-white text-5xl sm:text-6xl -my-3" />
        <span className="mt-1 text-[8px] sm:text-[9px] tracking-[0.18em] text-slate-300 font-inter">
          IN SEARCH OF INCREDIBLE
        </span>
      </div>
    ),
  },
  {
    name: "Acer",
    render: () => <SiAcer className="text-[#83b81a] text-5xl sm:text-6xl" />,
  },
  {
    name: "HP",
    render: () => <SiHp className="text-[#0096d6] text-4xl sm:text-5xl" />,
  },
  {
    name: "Dell",
    render: () => <SiDell className="text-[#007db8] text-4xl sm:text-5xl" />,
  },
  {
    name: "Lenovo",
    render: () => (
      <div className="rounded-md bg-[#e2231a] px-4 py-1.5 flex items-center justify-center shadow-sm">
        <SiLenovo className="text-white text-4xl sm:text-5xl -my-3" />
      </div>
    ),
  },
  {
    name: "MSI",
    render: () => (
      <div className="flex items-center gap-2">
        <SiMsi className="text-white text-5xl sm:text-6xl" />
      </div>
    ),
  },
  {
    name: "Intel",
    render: () => <SiIntel className="text-white text-5xl sm:text-6xl" />,
  },
  {
    name: "AMD",
    render: () => <SiAmd className="text-white text-5xl sm:text-6xl" />,
  },
  {
    name: "NVIDIA",
    render: () => (
      <div className="flex flex-col items-center justify-center">
        <SiNvidia className="text-[#76b900] text-3xl sm:text-4xl" />
        <span className="mt-1 text-xs sm:text-sm font-extrabold tracking-widest text-white font-inter">
          NVIDIA
        </span>
      </div>
    ),
  },
  {
    name: "Samsung",
    render: () => <SiSamsung className="text-white text-5xl sm:text-6xl" />,
  },
];

const TRUST_FEATURES = [
  {
    icon: <FiAward size={20} />,
    line1: "100% Genuine",
    line2: "Products",
  },
  {
    icon: <BsShieldCheck size={20} />,
    line1: "Official Warranty",
    line2: "& Support",
  },
  {
    icon: <FiTruck size={20} />,
    line1: "Fast & Reliable",
    line2: "Delivery",
  },
  {
    icon: <FiHeadphones size={20} />,
    line1: "Dedicated",
    line2: "Customer Support",
  },
];

const BrandSection = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 px-4 bg-[#04091a]">
      {/* Background Image */}
      <img
        src="/trusted-brands-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#04091a]/55 md:bg-[#04091a]/40"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Top Badge */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-[#7c3aed]/70" />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#7c3aed]/70 bg-[#091026]/85 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] backdrop-blur-md">
            <BsShieldCheck size={15} className="text-[#a78bfa]" />
            Trusted Brands
          </span>
          <span className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-[#7c3aed]/70" />
        </div>

        {/* Heading & Subtext */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold font-inter text-white leading-tight tracking-tight">
            We carry only the most{" "}
            <span className="bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] bg-clip-text text-transparent">
              reputable brands
            </span>{" "}
            in the industry.
          </h2>
          <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-300 font-inter leading-relaxed">
            Shop with confidence. Get genuine products from world-renowned
            brands at{" "}
            <span className="font-bold text-[#9d7cff]">TECH ZONE</span>.
          </p>
        </div>

        {/* Brand Logos Grid (2 rows of 5 on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-10">
          {BRAND_ITEMS.map((brand) => (
            <div
              key={brand.name}
              title={brand.name}
              className="group flex h-24 sm:h-[104px] items-center justify-center rounded-xl border border-white/10 bg-[#070e23]/85 px-4 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/60 hover:bg-[#0c1633]/90 hover:shadow-[0_12px_28px_-10px_rgba(124,58,237,0.45)]"
            >
              {brand.render()}
            </div>
          ))}
        </div>

        {/* Trust Features Bar */}
        <div className="rounded-2xl lg:rounded-full border border-white/10 bg-[#070e23]/85 px-5 py-4 sm:px-8 sm:py-5 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-white/10">
            {TRUST_FEATURES.map((feat) => (
              <div
                key={feat.line1}
                className="flex items-center justify-start lg:justify-center gap-3 lg:px-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/40 text-[#a78bfa]">
                  {feat.icon}
                </div>
                <div className="text-left font-inter leading-snug">
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {feat.line1}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-300">
                    {feat.line2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
