import { GoHome } from "react-icons/go";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar, FaShieldAlt, FaThumbsUp } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi2";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { LuCrown } from "react-icons/lu";
import { AiOutlineSafety } from "react-icons/ai";
import { TiArrowSortedDown } from "react-icons/ti";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import { useState } from "react";

const dummyReviews = [
  {
    id: 1,
    name: "Sadun Perera",
    verified: true,
    rating: 5,
    date: "May 20, 2024",
    title: "Excellent performance and build quality!",
    review:
      "I bought ASUS ROG Strix G16. Performance is insane! Delivery was also super fast. Highly recommended!",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500&auto=format&fit=crop",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Nimali Fernando",
    verified: true,
    rating: 4,
    date: "May 19, 2024",
    title: "Great graphics card!",
    review: "MSI RTX 4060 works perfectly. Great for gaming and heavy editing.",
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=500&auto=format&fit=crop",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Kasun Jayasinghe",
    verified: true,
    rating: 5,
    date: "May 18, 2024",
    title: "Very comfortable and good sound quality",
    review:
      "Logitech G Pro X headset is very comfortable. Sound clarity is amazing!",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop",
    avatar: "https://randomuser.me/api/portraits/men/51.jpg",
  },
];

const stats = [
  {
    id: 1,
    icon: <HiOutlineUsers size={28} />,
    value: "156+",
    label: "Total Reviews",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    id: 2,
    icon: <FaShieldAlt size={24} />,
    value: "120+",
    label: "Verified Buyers",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    id: 3,
    icon: <FaThumbsUp size={24} />,
    value: "98%",
    label: "Recommend Us",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    id: 4,
    icon: <LuCrown size={26} />,
    value: "Top",
    label: "Rated Store",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
];

const CustomerReview = () => {
  const [selectedRating, setSelectedRating] = useState(0);
  return (
    <div>
      <section className="relative overflow-hidden w-full min-h-[200px] md:min-h-[300px] bg-[#00010a] text-[#f5f5f6] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="reviews.png"
            alt="review Background"
            className="w-full h-full object-cover lg:object-contain lg:object-right"
          />
          <div className="absolute inset-0 bg-black/60 lg:bg-black/20"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-14 lg:py-0 lg:grid lg:grid-cols-2 gap-4 items-center">
          {/* LEFT CONTENT */}
          <div className="pr-2">
            <div className="w-full flex">
              <span
                className="
                inline-flex items-center gap-1
                text-[10px] md:text-[14px]
                font-inter
                bg-blue-900/40
                text-blue-400
                px-3 md:px-4
                py-1.5 md:py-2
                rounded-full
                border border-blue-500/30
                backdrop-blur-sm
              "
              >
                <GoHome size={14} className="md:w-4 md:h-4" />

                <Link
                  to="/"
                  className="hover:text-white transition-colors duration-300 text-sm"
                >
                  Home
                </Link>

                <MdKeyboardArrowRight
                  size={16}
                  className="md:w-5 md:h-5 text-white/70"
                />

                <Link
                  to="/reviews"
                  className="hover:text-white transition-colors duration-300 text-sm"
                >
                  Customer Review
                </Link>
              </span>
            </div>

            <h1 className="mt-5 text-[32px] md:text-5xl lg:text-6xl font-bold font-inter leading-tight">
              Customer <span className="home-header-section-h1">Review</span>
            </h1>

            <p className="lg:flex hidden mt-5 text-gray-300 text-base leading-relaxed">
              Real feedback from our amazing customers <br /> Tech Zone Your
              satisfaction is our top priority.
            </p>
            <p className="lg:hidden mt-5 text-gray-300 text-base leading-relaxed ">
              Real feedback from our amazing customers Your satisfaction is our
              top priority
            </p>
          </div>

          {/* Empty right column for desktop spacing */}
          <div className="hidden lg:block"></div>
        </div>
      </section>
      <div className="bg-[#080E1F] lg:py-8 py-4 px-5 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
          <div className="space-y-6">
            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7">
              {/* Desktop: Top (Rating + Progress) | Bottom (Stats Cards) */}
              <div className="space-y-8">
                {/* TOP SECTION: Rating + Progress Bars */}
                <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                  {/* Rating */}
                  <div className="flex flex-col items-center border-b sm:border-b-0 sm:border-r border-white/10 pb-6 sm:pb-0 sm:pr-8">
                    <div className="flex items-center gap-3">
                      <FaStar className="text-yellow-400 text-5xl" />
                      <h2 className="text-5xl font-bold text-white">4.8</h2>
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-xl" />
                      ))}
                    </div>
                    <p className="text-gray-400 mt-4 text-sm">
                      Based on 156 reviews
                    </p>
                  </div>

                  {/* Progress Bars */}
                  <div className="flex-1 w-full sm:w-auto">
                    <div className="space-y-3">
                      {[
                        { star: 5, value: "80%" },
                        { star: 4, value: "14%" },
                        { star: 3, value: "4%" },
                        { star: 2, value: "1%" },
                        { star: 1, value: "1%" },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <span className="text-sm w-6 text-gray-300">
                            {item.star}
                          </span>
                          <FaStar className="text-yellow-400 text-sm" />
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden min-w-[120px]">
                            <div
                              style={{ width: item.value }}
                              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500"
                            ></div>
                          </div>
                          <span className="text-sm text-gray-400 w-10">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* BOTTOM SECTION: Stats Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {stats.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#050D1D] border-r border-white/10  p-4 flex flex-col items-center justify-center text-center"
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.bg} ${item.color}`}
                      >
                        {item.icon}
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-white">
                        {item.value}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1 tracking-wide">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7 ">
              {/* TOP */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-white">
                  All Reviews <span className="text-blue-400">(156)</span>
                </h2>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Rating Filter */}
                  <div className="relative w-full sm:w-[220px]">
                    <select
                      className="
                      w-full
                      appearance-none
                      rounded-lg
                      border
                      border-white/10
                      bg-gradient-to-b
                      from-[#101B38]
                      to-[#0B1224]
                      px-4
                      py-3
                      pr-12
                      text-sm
                      font-medium
                      text-gray-200
                      shadow-lg
                      backdrop-blur-xl
                      transition-all
                      duration-300
                      focus:border-violet-500/60
                      focus:ring-4
                      focus:ring-violet-500/10
                      focus:outline-none
                      cursor-pointer
                    "
                    >
                      <option className="bg-[#0B1224] text-white">
                        All Ratings
                      </option>

                      <option className="bg-[#0B1224] text-white">
                        5 Star
                      </option>

                      <option className="bg-[#0B1224] text-white">
                        4 Star
                      </option>

                      <option className="bg-[#0B1224] text-white">
                        3 Star
                      </option>
                    </select>

                    {/* Custom Arrow */}
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                      <TiArrowSortedDown />
                    </div>
                  </div>

                  {/* Sort Filter */}
                  <div className="relative w-full sm:w-[220px]">
                    <select
                      className="
                      w-full
                      appearance-none
                      rounded-lg
                      border
                      border-white/10
                      bg-gradient-to-b
                      from-[#101B38]
                      to-[#0B1224]
                      px-4
                      py-3
                      pr-12
                      text-sm
                      font-medium
                      text-gray-200
                      shadow-lg
                      backdrop-blur-xl
                      transition-all
                      duration-300
                      focus:border-violet-500/60
                      focus:ring-4
                      focus:ring-violet-500/10
                      focus:outline-none
                      cursor-pointer
                    "
                    >
                      <option className="bg-[#0B1224] text-white">
                        Newest First
                      </option>

                      <option className="bg-[#0B1224] text-white">
                        Oldest First
                      </option>
                    </select>

                    {/* Custom Arrow */}
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                      <TiArrowSortedDown />
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-5 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-violet-500/50 scrollbar-track-white/5">
                {dummyReviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-2xl border border-white/10 bg-[#07101F] p-4 lg:p-5 hover:border-violet-500/40 active:border-violet-500/40 transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                      <div className="flex items-start flex-1 gap-4">
                        <div className="relative">
                          <img
                            src={review.avatar}
                            alt={review.name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-violet-500"
                          />
                          {review.verified && (
                            <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                              <IoMdCheckmarkCircle className="text-white text-sm" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div>
                            <h3 className="text-lg font-bold font-cormorant tracking-[3px] text-white">
                              {review.name}
                            </h3>
                            <p className="text-gray-400 text-sm mt-1">
                              {review.date}
                            </p>
                          </div>
                          {/* STARS */}
                          <div className="flex items-center gap-1 mt-4">
                            {[...Array(5)].map((_, index) =>
                              index < review.rating ? (
                                <FaStar
                                  key={index}
                                  className="text-yellow-400"
                                />
                              ) : (
                                <FaRegStar
                                  key={index}
                                  className="text-gray-500"
                                />
                              ),
                            )}
                          </div>

                          <h4 className="text-white font-semibold mt-3 text-lg font-inter">
                            {review.title}
                          </h4>

                          <p className="text-gray-300 mt-2 leading-relaxed text-sm md:text-base">
                            {review.review}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <button className="w-10 h-10 rounded-lg bg-[#0A1325] border border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400 transition-all duration-300 flex items-center justify-center">
                  <MdOutlineKeyboardArrowLeft />
                </button>
                <button className="w-10 h-10 rounded-lg bg-violet-500/20 border border-violet-500/50 text-violet-400 font-semibold">
                  1
                </button>
                <button className="w-10 h-10 rounded-lg bg-[#0A1325] border border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400 transition-all duration-300">
                  2
                </button>
                <button className="w-10 h-10 rounded-lg bg-[#0A1325] border border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400 transition-all duration-300">
                  3
                </button>
                <button className="w-10 h-10 rounded-lg bg-[#0A1325] border border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400 transition-all duration-300 flex items-center justify-center">
                  <MdOutlineKeyboardArrowRight />
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7 ">
              <h2 className="text-2xl font-bold text-white font-cormorant">
                Write a Review
              </h2>

              <div className="w-16 h-[3px] bg-gradient-to-r from-violet-500 to-blue-500 rounded-full mt-3"></div>

              <p className="text-gray-400 mt-5 text-sm leading-relaxed tracking-wide font-inter">
                Share your experience with us and help other customers.
              </p>
              <div className="mt-6">
                <p className="block text-white/70 text-sm font-medium mb-2 tracking-[3px]">
                  Overall Rating
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setSelectedRating(star)}
                      className={`w-12 h-12 border rounded-xl flex justify-center items-center transition-all duration-300 ${
                        selectedRating >= star
                          ? "bg-yellow-500/10 border-yellow-500/40"
                          : "bg-[#101b38] border-white/10]"
                      }`}
                    >
                      <FaStar
                        className={`text-xl ${
                          selectedRating >= star
                            ? "text-yellow-400"
                            : "text-gray-600"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              {/* Review Field */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-white/70 text-sm font-medium tracking-[3px]">
                    Your Review
                  </label>

                  <span className="text-xs text-gray-500">
                    Share your experience
                  </span>
                </div>

                <div className="relative">
                  <textarea
                    rows={5}
                    placeholder="Write your review here..."
                    className="
                    w-full
                    resize-none
                    rounded-lg
                    border
                    border-white/10
                    bg-gradient-to-b
                    from-[#101B38]
                    to-[#0B1224]
                    px-4
                    py-4
                    text-sm
                    text-gray-200
                    placeholder:text-gray-500
                    shadow-lg
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    focus:border-blue-500/60
                    focus:ring-4
                    focus:ring-blue-500/10
                    focus:outline-none
                  "
                  />

                  {/* Bottom Glow */}
                  <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-white/5"></div>
                </div>
              </div>

              <div className="mt-6">
                <button className="w-full submit-btn-bg text-white font-semibold font-inter py-2 px-6 rounded-lg hover:from-violet-600 hover:to-blue-600 transition-all duration-300 tracking-wider flex items-center justify-center">
                  <FiSend size={15} className="mr-2" />
                  Submit Review
                </button>
              </div>
              <div className="mt-6">
                <p className="flex items-center justify-center text-xs text-gray-500 font-inter gap-1">
                  <AiOutlineSafety />
                  <span className="text-gray-500 text-xs font-inter ">
                    Your review will be visible after admin approval.
                  </span>
                </p>
              </div>
            </div>
            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7">
              <div className="flex items-center justify-center gap-2">
                <div className="w-16 h-16  flex-shrink-0 flex items-center justify-center rounded-full icon-bg text-[#c3bedd]">
                  <AiOutlineSafety size={28} />
                </div>
                <div>
                  <p className="text-[#f5f5f6] text-lg font-bold font-inter">
                    We Value Your Feedback!
                  </p>
                  <p className="text-gray-400 lg:text-xs text-sm leading-relaxed tracking-wide font-inter">
                    Your opinion matters to us. Help us improve by sharing your
                    experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerReview;
