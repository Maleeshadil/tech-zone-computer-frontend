import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Kavindu Perera",
    role: "Gaming Enthusiast",
    avatar: "KP",
    rating: 5,
    review:
      "Best tech store in Sri Lanka! Got my RTX 4070 at an unbeatable price. Delivery was super fast and packaging was perfect.",
  },
  {
    name: "Dilshan Fernando",
    role: "Software Engineer",
    avatar: "DF",
    rating: 5,
    review:
      "Ordered a laptop for work and it arrived the next day. The product was 100% original with full warranty. Highly recommend Tech Zone!",
  },
  {
    name: "Nimasha Silva",
    role: "Content Creator",
    avatar: "NS",
    rating: 5,
    review:
      "Amazing customer service! They helped me pick the right monitor for video editing. Very knowledgeable staff and great prices.",
  },
  {
    name: "Tharindu Jayawardena",
    role: "PC Builder",
    avatar: "TJ",
    rating: 5,
    review:
      "Built my entire gaming rig with parts from Tech Zone. Everything was genuine and the prices were the best I found anywhere online.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-[#060c1a] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-cormorant">
            What Our{" "}
            <span className="home-header-section-h1">Customers Say</span>
          </h2>
          <p className="text-gray-400 mt-2 text-base font-inter">
            Real reviews from real customers across Sri Lanka
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#0E1527] to-[#0F1527] border border-white/10 flex flex-col gap-4 hover:border-[#6c63ff]/40 transition duration-300"
            >
              <div className="flex gap-1">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <FaStar key={j} size={14} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm font-inter leading-relaxed flex-1">
                "{r.review}"
              </p>
              <div className="flex items-center gap-3 mt-2">
                <div className="w-10 h-10 rounded-full bg-[#3a2386] flex items-center justify-center text-white text-xs font-bold font-inter">
                  {r.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold font-inter">
                    {r.name}
                  </p>
                  <p className="text-gray-500 text-xs font-inter">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
