import { GoHome } from "react-icons/go";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar, FaShieldAlt, FaThumbsUp } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi2";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { LuCrown } from "react-icons/lu";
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
    <div className="bg-[#080E1F] min-h-screen">
      {/* HERO SECTION */}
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
              <span className="inline-flex items-center gap-1 text-[10px] md:text-[14px] font-inter bg-blue-900/40 text-blue-400 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <GoHome size={14} className="md:w-4 md:h-4" />

                <Link
                  to="/"
                  className="hover:text-white transition-colors duration-300"
                >
                  Home
                </Link>

                <MdKeyboardArrowRight
                  size={16}
                  className="md:w-5 md:h-5 text-white/70"
                />

                <Link
                  to="/reviews"
                  className="hover:text-white transition-colors duration-300"
                >
                  Customer Review
                </Link>
              </span>
            </div>

            <h1 className="mt-5 text-[32px] md:text-5xl lg:text-6xl font-bold font-inter leading-tight">
              Customer <span className="home-header-section-h1">Review</span>
            </h1>

            <p className="lg:flex hidden mt-5 text-gray-300 text-sm md:text-base leading-relaxed">
              Real feedback from our amazing customers <br />
              Tech Zone Your satisfaction is our top priority.
            </p>

            <p className="lg:hidden mt-5 text-gray-300 text-sm md:text-base leading-relaxed">
              Real feedback from our amazing customers Your satisfaction is our
              top priority
            </p>
          </div>

          {/* Empty right column for desktop spacing */}
          <div className="hidden lg:block"></div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="px-4 md:px-8 lg:px-10 py-6 lg:py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            {/* OVERVIEW */}
            <div className="rounded-3xl border border-white/10 bg-[#0b1329] backdrop-blur-xl p-5 lg:p-7 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
                {/* RATING */}
                <div className="flex flex-col items-center lg:items-start border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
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

                {/* BARS + STATS */}
                <div className="space-y-8">
                  {/* STAR BARS */}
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

                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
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

                  {/* STATS */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/10 bg-[#0f1833] p-4 flex flex-col items-center justify-center text-center"
                      >
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.bg} ${item.color}`}
                        >
                          {item.icon}
                        </div>

                        <h3 className="mt-3 text-xl font-bold text-white">
                          {item.value}
                        </h3>

                        <p className="text-sm text-gray-400 mt-1">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* REVIEW LIST */}
            <div className="rounded-3xl border border-white/10 bg-[#0b1329] p-5 lg:p-7">
              {/* TOP */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-white">
                  All Reviews <span className="text-blue-400">(156)</span>
                </h2>

                <div className="flex flex-col sm:flex-row gap-3">
                  <select className="bg-[#101b38] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none">
                    <option>All Ratings</option>
                    <option>5 Star</option>
                    <option>4 Star</option>
                    <option>3 Star</option>
                  </select>

                  <select className="bg-[#101b38] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none">
                    <option>Newest First</option>
                    <option>Oldest First</option>
                  </select>
                </div>
              </div>

              {/* REVIEW CARDS */}
              <div className="space-y-5">
                {dummyReviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-2xl border border-white/10 bg-[#0f1833] p-4 lg:p-5 hover:border-violet-500/40 transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                      {/* USER */}
                      <div className="flex items-start gap-4 flex-1">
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
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-white font-semibold text-lg">
                              {review.name}
                            </h3>

                            {review.verified && (
                              <span className="px-3 py-1 rounded-full text-xs bg-blue-500/15 text-blue-400 border border-blue-500/20">
                                Verified Buyer
                              </span>
                            )}
                          </div>

                          <p className="text-gray-400 text-sm mt-1">
                            {review.date}
                          </p>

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

                          <h4 className="text-white font-semibold mt-3 text-lg">
                            {review.title}
                          </h4>

                          <p className="text-gray-300 mt-2 leading-relaxed text-sm md:text-base">
                            {review.review}
                          </p>
                        </div>
                      </div>

                      {/* PRODUCT IMAGE */}
                      <div className="w-full lg:w-[120px] h-[120px] rounded-2xl overflow-hidden border border-violet-500/30 shrink-0">
                        <img
                          src={review.image}
                          alt="product"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* PAGINATION */}
              <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
                {[1, 2, 3].map((item) => (
                  <button
                    key={item}
                    className={`w-11 h-11 rounded-xl border transition-all duration-300 ${
                      item === 1
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 border-transparent text-white"
                        : "border-white/10 bg-[#0f1833] text-gray-400 hover:border-violet-500/40"
                    }`}
                  >
                    {item}
                  </button>
                ))}

                <span className="text-gray-500">...</span>

                <button className="w-11 h-11 rounded-xl border border-white/10 bg-[#0f1833] text-gray-400 hover:border-violet-500/40">
                  16
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {/* WRITE REVIEW */}
            <div className="rounded-3xl border border-white/10 bg-[#0b1329] p-5 lg:p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-white">Write a Review</h2>

              <div className="w-16 h-[3px] bg-gradient-to-r from-violet-500 to-blue-500 rounded-full mt-3"></div>

              <p className="text-gray-400 mt-5 text-sm leading-relaxed">
                Share your experience with us and help other customers.
              </p>

              {/* RATING */}
              <div className="mt-7">
                <label className="text-white text-sm font-medium">
                  Overall Rating
                </label>

                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setSelectedRating(star)}
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                        selectedRating >= star
                          ? "bg-yellow-500/10 border-yellow-500/40"
                          : "bg-[#101b38] border-white/10"
                      }`}
                    >
                      <FaStar
                        className={
                          selectedRating >= star
                            ? "text-yellow-400"
                            : "text-gray-500"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* TEXTAREA */}
              <div className="mt-6">
                <label className="text-white text-sm font-medium">
                  Your Review
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your review here..."
                  className="w-full mt-3 rounded-2xl bg-[#101b38] border border-white/10 focus:border-violet-500/40 outline-none px-4 py-4 text-sm text-white resize-none"
                ></textarea>
              </div>

              {/* NAME */}
              <div className="mt-6">
                <label className="text-white text-sm font-medium">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full mt-3 h-14 rounded-2xl bg-[#101b38] border border-white/10 focus:border-violet-500/40 outline-none px-4 text-sm text-white"
                />
              </div>

              {/* BUTTON */}
              <button className="mt-7 w-full h-14 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-3 text-white font-semibold">
                <FiSend />
                Submit Review
              </button>

              <p className="text-xs text-gray-500 mt-4 text-center">
                Your review will be visible after admin approval.
              </p>
            </div>

            {/* FEEDBACK CARD */}
            <div className="rounded-3xl border border-white/10 bg-[#0b1329] p-6">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shrink-0">
                  <FaShieldAlt className="text-white text-4xl" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white leading-tight">
                    We Value Your Feedback!
                  </h3>

                  <p className="text-gray-400 mt-3 leading-relaxed text-sm">
                    Your reviews help us improve and help other customers choose
                    better.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 mt-8">
                <FaStar className="text-violet-400 text-2xl" />
                <FaThumbsUp className="text-pink-400 text-2xl" />
                <FiSend className="text-blue-400 text-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerReview;
