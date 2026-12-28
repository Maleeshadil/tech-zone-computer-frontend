import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { GoHome } from "react-icons/go";
import {
  MdKeyboardArrowRight,
  MdOutlineKeyboardArrowRight,
  MdOutlineKeyboardArrowLeft,
} from "react-icons/md";
import { FaStar, FaRegStar, FaShieldAlt, FaThumbsUp } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi2";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { LuCrown } from "react-icons/lu";
import { AiOutlineSafety } from "react-icons/ai";
import { TiArrowSortedDown } from "react-icons/ti";
import { FiSend, FiEdit2, FiTrash2, FiPackage, FiShoppingBag } from "react-icons/fi";
import api from "../utils/api.js";
import { useAuthContext } from "../context/useAuthContext.js";
import ThreeDotsAnimation from "../components/ThreeDotsAnimation.jsx";
import { useRealtimeEvent } from "../utils/useRealtimeEvent.js";

const formatReviewDate = (dateValue) => {
  if (!dateValue) return "";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getReviewerName = (userObj) => {
  const full = `${userObj?.firstName || ""} ${userObj?.lastName || ""}`.trim();
  return full || "Verified Customer";
};

const getReviewerInitials = (userObj) => {
  const f = userObj?.firstName?.[0] || "";
  const l = userObj?.lastName?.[0] || "";
  return (f + l).toUpperCase() || "TZ";
};

const REVIEWS_PER_PAGE = 5;

const CustomerReview = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialType =
    searchParams.get("type") === "product" ? "product" : "store";
  const paramOrderId = searchParams.get("orderId") || "";
  const paramProductId = searchParams.get("productId") || "";

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalFiltered, setTotalFiltered] = useState(0);

  const [ratingFilter, setRatingFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [reviewStats, setReviewStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    recommendPercentage: 0,
    ratingDistribution: [5, 4, 3, 2, 1].map((rating) => ({
      rating,
      count: 0,
      percentage: 0,
    })),
  });

  // Review Form State (Store vs Product)
  const [reviewType, setReviewType] = useState(initialType);
  const [eligibleProducts, setEligibleProducts] = useState([]);
  const [selectedOrderProductKey, setSelectedOrderProductKey] = useState(
    paramOrderId && paramProductId ? `${paramOrderId}:${paramProductId}` : "",
  );
  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState("");
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Customer's own reviews (for Edit/Delete policy)
  const [myReviews, setMyReviews] = useState([]);

  useEffect(() => {
    const typeFromUrl = searchParams.get("type");
    if (typeFromUrl === "product" || typeFromUrl === "store") {
      setReviewType(typeFromUrl);
    }
    const oId = searchParams.get("orderId");
    const pId = searchParams.get("productId");
    if (oId && pId) {
      setSelectedOrderProductKey(`${oId}:${pId}`);
    }
  }, [searchParams]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get("/reviews/stats");
      if (res.data?.data) {
        setReviewStats(res.data.data);
      }
    } catch {
      // Ignore
    }
  }, []);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/reviews", {
        params: {
          page: currentPage,
          limit: REVIEWS_PER_PAGE,
          rating: ratingFilter !== "all" ? ratingFilter : undefined,
          sort: sortBy,
        },
      });
      setReviews(res.data?.data || []);
      setTotalPages(res.data?.pagination?.totalPages || 1);
      setTotalFiltered(res.data?.pagination?.total || 0);
    } catch {
      setReviews([]);
      setTotalPages(1);
      setTotalFiltered(0);
    } finally {
      setLoading(false);
    }
  }, [currentPage, ratingFilter, sortBy]);

  const fetchCustomerReviewData = useCallback(async () => {
    if (!user) {
      setEligibleProducts([]);
      setMyReviews([]);
      return;
    }
    try {
      const [eligibleRes, myRes] = await Promise.all([
        api.get("/reviews/eligible-products"),
        api.get("/reviews/my-reviews"),
      ]);
      const items = eligibleRes.data?.data || [];
      setEligibleProducts(items);
      setMyReviews(myRes.data?.data || []);

      if (!selectedOrderProductKey && items.length > 0) {
        const firstUnreviewed = items.find((i) => !i.alreadyReviewed) || items[0];
        setSelectedOrderProductKey(
          `${firstUnreviewed.orderId}:${firstUnreviewed.productId}`,
        );
      }
    } catch {
      // Ignore
    }
  }, [user, selectedOrderProductKey]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  useEffect(() => {
    fetchCustomerReviewData();
  }, [fetchCustomerReviewData]);

  useRealtimeEvent("reviews:updated", () => {
    fetchStats();
    fetchReviews();
    fetchCustomerReviewData();
  });

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to submit a review");
      navigate("/login");
      return;
    }
    if (selectedRating < 1) {
      toast.error("Please select a star rating");
      return;
    }
    if (!comment.trim()) {
      toast.error("Please write your review comment");
      return;
    }

    try {
      setSubmitting(true);

      if (editingReviewId) {
        await api.put(`/reviews/${editingReviewId}`, {
          rating: selectedRating,
          comment: comment.trim(),
        });
        toast.success("Review updated! It will appear after admin approval.");
        setEditingReviewId(null);
      } else if (reviewType === "product") {
        const [orderId, productId] = selectedOrderProductKey.split(":");
        if (!orderId || !productId) {
          toast.error("Please select a delivered product to review");
          setSubmitting(false);
          return;
        }
        await api.post("/reviews", {
          reviewType: "product",
          orderId,
          productId,
          rating: selectedRating,
          comment: comment.trim(),
        });
        toast.success("Product review submitted! Visible after admin approval.");
      } else {
        await api.post("/reviews", {
          reviewType: "store",
          rating: selectedRating,
          comment: comment.trim(),
        });
        toast.success("Store review submitted! Visible after admin approval.");
      }

      setSelectedRating(0);
      setComment("");
      fetchCustomerReviewData();
      fetchStats();
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (rev) => {
    setEditingReviewId(rev._id);
    setReviewType(rev.reviewType || "store");
    setSelectedRating(rev.rating);
    setComment(rev.comment);
  };

  const handleDeleteMyReview = async (reviewId) => {
    try {
      await api.delete(`/reviews/${reviewId}`);
      toast.success("Review deleted successfully");
      if (editingReviewId === reviewId) {
        setEditingReviewId(null);
        setSelectedRating(0);
        setComment("");
      }
      fetchCustomerReviewData();
      fetchStats();
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete review.");
    }
  };

  const statCards = [
    {
      id: 1,
      icon: <HiOutlineUsers size={28} />,
      value: String(reviewStats.totalReviews),
      label: "Total Reviews",
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      id: 2,
      icon: <FaShieldAlt size={24} />,
      value: String(reviewStats.totalReviews),
      label: "Verified Buyers",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      id: 3,
      icon: <FaThumbsUp size={24} />,
      value: `${reviewStats.recommendPercentage}%`,
      label: "Recommend Us",
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      id: 4,
      icon: <LuCrown size={26} />,
      value:
        reviewStats.averageRating > 0 ? `${reviewStats.averageRating}/5` : "-",
      label: "Average Rating",
      color: "text-orange-400",
      bg: "bg-orange-500/10",
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden w-full min-h-[200px] md:min-h-[300px] bg-[#00010a] text-[#f5f5f6] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="reviews.png"
            alt="review Background"
            className="w-full h-full object-cover lg:object-contain lg:object-right"
          />
          <div className="absolute inset-0 bg-black/60 lg:bg-black/20"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-14 lg:py-0 lg:grid lg:grid-cols-2 gap-4 items-center">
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

          <div className="hidden lg:block"></div>
        </div>
      </section>

      <div className="bg-[#080E1F] lg:py-8 py-4 px-5 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
          <div className="space-y-6">
            {/* Overview Stats Card */}
            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7">
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                  <div className="flex flex-col items-center border-b sm:border-b-0 sm:border-r border-white/10 pb-6 sm:pb-0 sm:pr-8">
                    <div className="flex items-center gap-3">
                      <FaStar className="text-yellow-400 text-5xl" />
                      <h2 className="text-5xl font-bold text-white">
                        {reviewStats.averageRating.toFixed(1)}
                      </h2>
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      {[1, 2, 3, 4, 5].map((star) =>
                        star <= Math.round(reviewStats.averageRating) ? (
                          <FaStar
                            key={star}
                            className="text-yellow-400 text-xl"
                          />
                        ) : (
                          <FaRegStar
                            key={star}
                            className="text-gray-600 text-xl"
                          />
                        ),
                      )}
                    </div>
                    <p className="text-gray-400 mt-4 text-sm">
                      Based on {reviewStats.totalReviews} store reviews
                    </p>
                  </div>

                  <div className="flex-1 w-full sm:w-auto">
                    <div className="space-y-3">
                      {reviewStats.ratingDistribution.map((item) => (
                        <div
                          key={item.rating}
                          className="flex items-center gap-3"
                        >
                          <span className="text-sm w-6 text-gray-300">
                            {item.rating}
                          </span>
                          <FaStar className="text-yellow-400 text-sm" />
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden min-w-[120px]">
                            <div
                              style={{ width: `${item.percentage}%` }}
                              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500"
                            ></div>
                          </div>
                          <span className="text-sm text-gray-400 w-10">
                            {item.percentage}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {statCards.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#050D1D] border-r border-white/10 p-4 flex flex-col items-center justify-center text-center"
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

            {/* Store Reviews List */}
            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-white">
                  Store Reviews{" "}
                  <span className="text-blue-400">({totalFiltered})</span>
                </h2>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative w-full sm:w-[220px]">
                    <select
                      value={ratingFilter}
                      onChange={(e) => {
                        setRatingFilter(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full appearance-none rounded-lg border border-white/10 bg-gradient-to-b from-[#101B38] to-[#0B1224] px-4 py-3 pr-12 text-sm font-medium text-gray-200 shadow-lg focus:border-violet-500/60 focus:outline-none cursor-pointer"
                    >
                      <option value="all" className="bg-[#0B1224] text-white">
                        All Ratings
                      </option>
                      <option value="5" className="bg-[#0B1224] text-white">
                        5 Star
                      </option>
                      <option value="4" className="bg-[#0B1224] text-white">
                        4 Star
                      </option>
                      <option value="3" className="bg-[#0B1224] text-white">
                        3 Star
                      </option>
                      <option value="2" className="bg-[#0B1224] text-white">
                        2 Star
                      </option>
                      <option value="1" className="bg-[#0B1224] text-white">
                        1 Star
                      </option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                      <TiArrowSortedDown />
                    </div>
                  </div>

                  <div className="relative w-full sm:w-[220px]">
                    <select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full appearance-none rounded-lg border border-white/10 bg-gradient-to-b from-[#101B38] to-[#0B1224] px-4 py-3 pr-12 text-sm font-medium text-gray-200 shadow-lg focus:border-violet-500/60 focus:outline-none cursor-pointer"
                    >
                      <option value="newest" className="bg-[#0B1224] text-white">
                        Newest First
                      </option>
                      <option value="oldest" className="bg-[#0B1224] text-white">
                        Oldest First
                      </option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                      <TiArrowSortedDown />
                    </div>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="flex justify-center py-12">
                  <ThreeDotsAnimation />
                </div>
              ) : reviews.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#07101F] p-10 text-center">
                  <p className="text-base font-semibold text-white">
                    No Store Reviews Yet
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">
                    Be the first customer to share your experience with Tech Zone!
                  </p>
                </div>
              ) : (
                <div className="space-y-5 max-h-[420px] overflow-y-auto pr-2 dark-scrollbar">
                  {reviews.map((review) => {
                    const reviewerName = getReviewerName(review.userId);
                    const hasCustomAvatar =
                      review.userId?.image &&
                      review.userId.image !== "/images/default-profile.png";
                    return (
                      <div
                        key={review._id}
                        className="rounded-2xl border border-white/10 bg-[#07101F] p-4 lg:p-5 hover:border-violet-500/40 transition-all duration-300"
                      >
                        <div className="flex items-start gap-4">
                          <div className="relative shrink-0">
                            {hasCustomAvatar ? (
                              <img
                                src={review.userId.image}
                                alt={reviewerName}
                                className="w-14 h-14 rounded-full object-cover border-2 border-violet-500"
                              />
                            ) : (
                              <div className="w-14 h-14 rounded-full bg-[#3a2386] border-2 border-violet-500 flex items-center justify-center text-white text-sm font-bold font-inter">
                                {getReviewerInitials(review.userId)}
                              </div>
                            )}
                            <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5">
                              <IoMdCheckmarkCircle className="text-white text-sm" />
                            </div>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div>
                              <h3 className="text-lg font-bold font-cormorant tracking-[2px] text-white">
                                {reviewerName}
                              </h3>
                              <p className="text-gray-400 text-xs mt-0.5">
                                {formatReviewDate(review.createdAt)}
                              </p>
                            </div>

                            <div className="flex items-center gap-1 mt-3">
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

                            <p className="text-gray-300 mt-3 leading-relaxed text-sm md:text-base">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {!loading && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="w-10 h-10 rounded-lg bg-[#0A1325] border border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400 disabled:opacity-40 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    <MdOutlineKeyboardArrowLeft />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        type="button"
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-lg border font-semibold transition-all duration-300 cursor-pointer ${
                          currentPage === pageNum
                            ? "bg-violet-500/20 border-violet-500/50 text-violet-400"
                            : "bg-[#0A1325] border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400"
                        }`}
                      >
                        {pageNum}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="w-10 h-10 rounded-lg bg-[#0A1325] border border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-violet-400 disabled:opacity-40 transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    <MdOutlineKeyboardArrowRight />
                  </button>
                </div>
              )}
            </div>

            {/* Customer's Own Reviews (Edit / Delete Policy) */}
            {user && myReviews.length > 0 && (
              <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7">
                <h3 className="text-lg font-bold text-white mb-4">
                  My Submitted Reviews
                </h3>
                <div className="space-y-3">
                  {myReviews.map((rev) => (
                    <div
                      key={rev._id}
                      className="rounded-xl border border-white/10 bg-[#07101F] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-purple-500/20 border border-purple-500/30 px-2 py-0.5 text-[11px] font-semibold text-purple-300 uppercase">
                            {rev.reviewType}
                          </span>
                          {rev.productId?.name && (
                            <span className="text-xs font-semibold text-white truncate">
                              {rev.productId.name}
                            </span>
                          )}
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              rev.status === "Approved"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : rev.status === "Rejected"
                                ? "bg-rose-500/15 text-rose-300"
                                : "bg-amber-500/15 text-amber-300"
                            }`}
                          >
                            {rev.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-300 mt-2">
                          {rev.comment}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(rev)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B1224] px-3 py-1.5 text-xs text-slate-200 hover:border-blue-500/50 hover:text-blue-300 cursor-pointer"
                        >
                          <FiEdit2 size={12} />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMyReview(rev._id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B1224] px-3 py-1.5 text-xs text-rose-300 hover:border-rose-500/50 cursor-pointer"
                        >
                          <FiTrash2 size={12} />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Write a Review (Store OR Product) */}
          <div className="space-y-6">
            <form
              onSubmit={handleSubmitReview}
              className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-white font-cormorant">
                  {editingReviewId ? "Edit Review" : "Write a Review"}
                </h2>
                {editingReviewId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingReviewId(null);
                      setSelectedRating(0);
                      setComment("");
                    }}
                    className="text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div className="w-16 h-[3px] bg-gradient-to-r from-violet-500 to-blue-500 rounded-full mt-3"></div>

              {/* Optional Toggle: Store Review vs Product Review */}
              {!editingReviewId && (
                <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#080f20] p-1">
                  <button
                    type="button"
                    onClick={() => setReviewType("store")}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                      reviewType === "store"
                        ? "bg-gradient-to-r from-[#5b47fb] to-[#2563eb] text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <FiShoppingBag size={13} />
                    Store Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewType("product")}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                      reviewType === "product"
                        ? "bg-gradient-to-r from-[#5b47fb] to-[#2563eb] text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <FiPackage size={13} />
                    Product Review
                  </button>
                </div>
              )}

              {/* Product Selector when Product Review is chosen */}
              {reviewType === "product" && !editingReviewId && (
                <div className="mt-5">
                  <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                    Select Delivered Product
                  </label>
                  {!user ? (
                    <p className="rounded-xl border border-white/10 bg-[#080f20] p-3 text-xs text-amber-300">
                      Please{" "}
                      <Link to="/login" className="underline font-semibold">
                        login
                      </Link>{" "}
                      to review your delivered products.
                    </p>
                  ) : eligibleProducts.length === 0 ? (
                    <p className="rounded-xl border border-white/10 bg-[#080f20] p-3 text-xs text-slate-400">
                      You have no delivered products available to review yet.
                    </p>
                  ) : (
                    <select
                      value={selectedOrderProductKey}
                      onChange={(e) => setSelectedOrderProductKey(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#080f20] px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#5b47fb] focus:outline-none"
                    >
                      {eligibleProducts.map((item) => {
                        const key = `${item.orderId}:${item.productId}`;
                        return (
                          <option
                            key={key}
                            value={key}
                            disabled={item.alreadyReviewed}
                            className="bg-[#080f20]"
                          >
                            {item.productName} (#{item.orderNumber})
                            {item.alreadyReviewed ? " — Already Reviewed" : ""}
                          </option>
                        );
                      })}
                    </select>
                  )}
                </div>
              )}

              <p className="text-gray-400 mt-4 text-sm leading-relaxed tracking-wide font-inter">
                Share your experience with us and help other customers.
              </p>

              <div className="mt-5">
                <p className="block text-white/70 text-sm font-medium mb-2 tracking-[3px]">
                  Overall Rating
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setSelectedRating(star)}
                      className={`w-12 h-12 border rounded-xl flex justify-center items-center transition-all duration-300 cursor-pointer ${
                        selectedRating >= star
                          ? "bg-yellow-500/10 border-yellow-500/40"
                          : "bg-[#101b38] border-white/10"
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
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={
                      reviewType === "product"
                        ? "Share how this product performs..."
                        : "Write your store review here..."
                    }
                    className="w-full resize-none rounded-lg border border-white/10 bg-gradient-to-b from-[#101B38] to-[#0B1224] px-4 py-4 text-sm text-gray-200 placeholder:text-gray-500 shadow-lg focus:border-blue-500/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full submit-btn-bg text-white font-semibold font-inter py-2.5 px-6 rounded-lg hover:from-violet-600 hover:to-blue-600 transition-all duration-300 tracking-wider flex items-center justify-center cursor-pointer disabled:opacity-60"
                >
                  <FiSend size={15} className="mr-2" />
                  {submitting
                    ? "Submitting..."
                    : editingReviewId
                    ? "Update Review"
                    : "Submit Review"}
                </button>
              </div>

              <div className="mt-6">
                <p className="flex items-center justify-center text-xs text-gray-500 font-inter gap-1">
                  <AiOutlineSafety />
                  <span className="text-gray-500 text-xs font-inter">
                    Your review will be visible after admin approval.
                  </span>
                </p>
              </div>
            </form>

            <div className="border rounded-2xl border-white/10 bg-[#050D1D] text-white p-5 lg:p-7">
              <div className="flex items-center justify-center gap-2">
                <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center rounded-full icon-bg text-[#c3bedd]">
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
