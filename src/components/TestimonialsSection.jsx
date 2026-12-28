import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FiEdit3, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import api from "../utils/api.js";
import { useRealtimeEvent } from "../utils/useRealtimeEvent.js";

const getInitials = (user) => {
  const first = user?.firstName?.[0] || "";
  const last = user?.lastName?.[0] || "";
  return (first + last).toUpperCase() || "TZ";
};

const getFullName = (user) => {
  const name = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();
  return name || "Verified Customer";
};

const VISIBLE_COUNT = 4;

const TestimonialsSection = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);

  const fetchApprovedReviews = useCallback(async () => {
    try {
      const res = await api.get("/reviews", {
        params: { page: 1, limit: 24 },
      });
      setReviews(res.data?.data || []);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApprovedReviews();
  }, [fetchApprovedReviews]);

  useRealtimeEvent("reviews:updated", fetchApprovedReviews);

  const canPrev = startIndex > 0;
  const canNext = startIndex + VISIBLE_COUNT < reviews.length;
  const visibleReviews = reviews.slice(startIndex, startIndex + VISIBLE_COUNT);

  const handlePrev = () => {
    if (!canPrev) return;
    setStartIndex((prev) => Math.max(0, prev - VISIBLE_COUNT));
  };

  const handleNext = () => {
    if (!canNext) return;
    setStartIndex((prev) =>
      Math.min(Math.max(0, reviews.length - VISIBLE_COUNT), prev + VISIBLE_COUNT),
    );
  };

  return (
    <section className="bg-[#060c1a] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-lg md:text-2xl font-bold text-white font-inter">
            What Our{" "}
            <span className="home-header-section-h1 font-cormorant">Customers Say</span>
          </h2>
          <p className="text-gray-400 mt-2 text-base font-inter">
            Hear from our satisfied customers who have experienced the Tech Zone
            difference.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="h-48 rounded-2xl bg-[#0E1527]/70 border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl bg-gradient-to-b from-[#0E1527] to-[#0F1527] border border-white/10 p-8 text-center">
            <p className="text-gray-300 text-sm sm:text-base font-inter">
              No customer reviews yet. Be the first to share your experience with
              Tech Zone!
            </p>
          </div>
        ) : (
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleReviews.map((r) => (
                <div
                  key={r._id}
                  className="p-6 rounded-2xl bg-gradient-to-b from-[#0E1527] to-[#0F1527] border border-white/10 flex flex-col gap-4 hover:border-[#6c63ff]/40 transition duration-300"
                >
                  <div className="flex gap-1">
                    {Array.from({ length: Number(r.rating || 5) }).map((_, j) => (
                      <FaStar key={j} size={14} className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm font-inter leading-relaxed flex-1">
                    &ldquo;{r.comment}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-10 h-10 rounded-full bg-[#3a2386] flex items-center justify-center text-white text-xs font-bold font-inter overflow-hidden">
                      {r.userId?.image &&
                      r.userId.image !== "/images/default-profile.png" ? (
                        <img
                          src={r.userId.image}
                          alt={getFullName(r.userId)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        getInitials(r.userId)
                      )}
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold font-inter">
                        {getFullName(r.userId)}
                      </p>
                      <p className="text-gray-500 text-xs font-inter">
                        Verified Buyer
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {reviews.length > VISIBLE_COUNT && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!canPrev}
                  aria-label="Previous reviews"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0E1527] text-white transition hover:border-[#6c63ff] hover:bg-[#5b47fb]/20 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canNext}
                  aria-label="Next reviews"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0E1527] text-white transition hover:border-[#6c63ff] hover:bg-[#5b47fb]/20 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Write Review Button */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/reviews?type=store"
            className="inline-flex items-center gap-2 rounded-xl home-shop-now-btn-bg px-6 py-3 font-inter text-sm font-semibold text-white tracking-wide shadow-[0_6px_20px_-6px_rgba(91,71,251,0.65)] hover:opacity-95 transition-all"
          >
            <FiEdit3 size={16} />
            Write Review
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
