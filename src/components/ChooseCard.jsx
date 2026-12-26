import { GrDocumentPerformance } from "react-icons/gr";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoPricetagOutline } from "react-icons/io5";

const features = [
  {
    icon: <GrDocumentPerformance size={22} />,
    title: "High Performance",
    description:
      "Powerful performance for gaming, streaming & professional work.",
  },
  {
    icon: <VscWorkspaceTrusted size={22} />,
    title: "Trusted Brands",
    description:
      "We partner with top global brands to ensure the best quality.",
  },
  {
    icon: <CiDeliveryTruck size={22} />,
    title: "Fast Delivery",
    description: "Islandwide delivery with safe & secure packaging guaranteed.",
  },
  {
    icon: <IoPricetagOutline size={22} />,
    title: "Best Prices",
    description:
      "Competitive prices with regular discounts and special offers.",
  },
];

const ChooseCard = () => {
  return (
    <section className="bg-[#080E1F] py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
        {/* Heading */}
        <h2 className="text-lg md:text-2xl font-bold text-white font-inter">
          Why Choose <span className="home-header-section-h1 font-cormorant">Tech Zone?</span>
        </h2>
        <p className="text-gray-400 mt-2 mb-10 text-base font-inter leading-relaxed">
          We provide the best experience for gamers & professionals
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 justify-items-center">
          {features.map((feature, index) => (
            <article
              key={index}
              className="group relative w-full min-h-[250px] mx-auto p-6 rounded-2xl overflow-hidden
              bg-gradient-to-br from-[#101830] via-[#0B1224] to-[#080E1F]
              border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]
              flex flex-col items-center justify-center text-center
              hover:-translate-y-1.5 hover:border-[#6c63ff]/50 hover:shadow-[0_18px_36px_-12px_rgba(92,78,223,0.35)]
              active:border-[#6c63ff]/50 active:scale-95 transition-all duration-300"
            >
              {/* Hover Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(108,99,255,0.16),transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#7047db] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Icon badge */}
              <div className="relative z-10 w-14 h-14 flex items-center justify-center rounded-2xl border border-[#6c63ff]/35 bg-gradient-to-br from-[#7047db]/30 to-[#4354e2]/15 mb-5 text-[#c3bedd] shadow-[0_8px_20px_-6px_rgba(112,71,219,0.45)] group-hover:scale-105 group-hover:border-[#6c63ff]/70 group-hover:from-[#7047db]/45 group-hover:to-[#4354e2]/30 transition-all duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="relative z-10 text-white font-semibold lg:text-base text-lg font-cormorant md:text-lg mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-400 text-[14px] md:text-s font-inter leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseCard;
