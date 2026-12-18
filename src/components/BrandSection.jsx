const brands = [
  { name: "ASUS", logo: "/brands/asus.png" },
  { name: "MSI", logo: "/brands/msi.png" },
  { name: "Gigabyte", logo: "/brands/gigabyte.png" },
  { name: "Intel", logo: "/brands/intel.png" },
  { name: "AMD", logo: "/brands/amd.png" },
  { name: "NVIDIA", logo: "/brands/nvidia.png" },
  { name: "Corsair", logo: "/brands/corsair.png" },
  { name: "Logitech", logo: "/brands/logitech.png" },
  { name: "Samsung", logo: "/brands/samsung.png" },
  { name: "Seagate", logo: "/brands/seagate.png" },
];

const BrandCard = ({ brand }) => (
  <div className="flex-shrink-0 flex items-center justify-center w-32 h-16 mx-4 rounded-xl bg-[#0E1527] border border-white/10 px-4 hover:border-[#6c63ff]/40 transition-colors duration-300">
    <span className="text-gray-400 font-inter font-semibold text-sm tracking-wider">
      {brand.name}
    </span>
  </div>
);

const BrandSection = () => {
  return (
    <section className="bg-[#080E1F] py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-cormorant">
          Trusted <span className="home-header-section-h1">Brands</span>
        </h2>
        <p className="text-gray-400 mt-2 text-base font-inter">
          We carry only the most reputable brands in the industry
        </p>
      </div>

      {/* Marquee */}
      <div className="relative flex overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <BrandCard key={i} brand={brand} />
          ))}
        </div>
        <div className="flex animate-marquee2 absolute top-0 whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <BrandCard key={i} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
