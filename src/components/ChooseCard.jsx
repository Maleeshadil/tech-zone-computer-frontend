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
        <h2 className="text-3xl md:text-4xl font-bold text-white font-cormorant">
          Why Choose <span className="home-header-section-h1">Tech Zone?</span>
        </h2>
        <p className="text-gray-400 mt-2 mb-10 text-base font-inter leading-relaxed">
          We provide the best experience for gamers & professionals
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 justify-items-center">
          {features.map((feature, index) => (
            <div
              key={index}
              className="w-full min-h-[250px] mx-auto p-6 rounded-2xl 
              bg-gradient-to-b from-[#0E1527] to-[#0F1527] 
              border border-white/10 
              flex flex-col items-center justify-center text-center
              hover:scale-105 hover:border-[#6c63ff]/40 active:border-[#6c63ff]/40 active:scale-95 transition duration-300"
            >
              {/* Icon circle */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#3a2386] mb-4 text-[#c3bedd]">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-white font-semibold lg:text-base text-lg font-cormorant md:text-lg mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-[14px] md:text-s font-inter leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseCard;
