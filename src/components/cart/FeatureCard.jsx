const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#173154] bg-[#081224] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.18)]">
      {/* Glow Effect */}
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-purple-600/10 blur-3xl transition-all duration-300 group-hover:bg-purple-500/20" />

      <div className="relative">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg">
          {icon}
        </div>

        <h3 className="text-lg font-semibold text-white">{title}</h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
