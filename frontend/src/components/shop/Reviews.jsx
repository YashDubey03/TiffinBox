
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Star,
  MessageSquare,
  Clock,
  Send,
  X,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  RefreshCw,
  UserRound,
  Utensils,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

const LIMIT = 10;

const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");
};

const formatDate = (date) => {
  if (!date) return "Recently";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Recently";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const StarRating = ({ rating = 0, size = 16 }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={size}
        className={
          star <= rating
            ? "fill-amber-400 text-amber-400"
            : "text-gray-300"
        }
      />
    ))}
  </div>
);

const StatCard = ({ icon: Icon, title, value, subtitle }) => (
  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          {value}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
        )}
      </div>

      <div className="rounded-xl bg-orange-50 p-3">
        <Icon size={22} className="text-orange-600" />
      </div>
    </div>
  </div>
);

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: "0.0",
    pendingReplies: 0,
    ratingBreakdown: {},
  });

  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedReview, setSelectedReview] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);
  const [replyError, setReplyError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // GET CURRENT SHOP ID
  const getCurrentShopId = () => {
    return localStorage.getItem("shopId");
  };

  // FETCH REVIEWS
  const fetchReviews = useCallback(async () => {
    try {
      const currentShopId = getCurrentShopId();

      if (!currentShopId) {
        setError("Shop ID not found. Please login again.");
        setReviews([]);
        return;
      }

      setLoading(true);
      setError("");

      const response = await axiosInstance.get(
        `/shop/${currentShopId}/reviews`,
        {
          params: {
            search: search.trim(),
            rating: ratingFilter,
            page,
            limit: LIMIT,
          },
        }
      );

      setReviews(response.data.reviews || []);

      const pagination = response.data.pagination || {};

      setTotalPages(
        Math.max(1, Number(pagination.totalPages) || 1)
      );
    } catch (err) {
      console.error(
        "Fetch reviews error:",
        err.response?.data || err
      );

      setError(
        err.response?.data?.message ||
          "Failed to load reviews."
      );
    } finally {
      setLoading(false);
    }
  }, [search, ratingFilter, page]);

  // FETCH REVIEW STATISTICS
  const fetchReviewStats = useCallback(async () => {
    try {
      const currentShopId = getCurrentShopId();

      if (!currentShopId) {
        setStatsLoading(false);
        return;
      }

      setStatsLoading(true);

      const response = await axiosInstance.get(
        `/shop/${currentShopId}/reviews/stats`
      );

      const result = response.data.stats || {};

      setStats({
        totalReviews: Number(result.totalReviews) || 0,
        averageRating: Number(
          result.averageRating || 0
        ).toFixed(1),
        pendingReplies: Number(result.pendingReplies) || 0,
        ratingBreakdown: result.ratingBreakdown || {},
      });
    } catch (err) {
      console.error(
        "Fetch review stats error:",
        err.response?.data || err
      );
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // INITIAL FETCH AND FILTER UPDATES
  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  useEffect(() => {
    fetchReviewStats();
  }, [fetchReviewStats]);

  // RESET PAGE WHEN FILTER CHANGES
  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleRatingChange = (value) => {
    setRatingFilter(value);
    setPage(1);
  };

  // OPEN REPLY MODAL
  const openReplyModal = (review) => {
    setSelectedReview(review);
    setReplyText(review.reply || "");
    setReplyError("");
    setSuccessMessage("");
  };

  // CLOSE REPLY MODAL
  const closeReplyModal = () => {
    if (replyLoading) return;

    setSelectedReview(null);
    setReplyText("");
    setReplyError("");
  };

  // SUBMIT REPLY
  const handleReplySubmit = async (e) => {
    e.preventDefault();

    const trimmedReply = replyText.trim();

    if (!trimmedReply) {
      setReplyError("Please enter a reply.");
      return;
    }

    if (trimmedReply.length > 1000) {
      setReplyError("Reply cannot exceed 1000 characters.");
      return;
    }

    const currentShopId = getCurrentShopId();

    if (!currentShopId) {
      setReplyError("Shop ID not found. Please login again.");
      return;
    }

    if (!selectedReview?.id) {
      setReplyError("Invalid review ID.");
      return;
    }

    try {
      setReplyLoading(true);
      setReplyError("");

      const response = await axiosInstance.patch(
        `/shop/${currentShopId}/reviews/${selectedReview.id}/reply`,
        {
          reply: trimmedReply,
        }
      );

      if (response.data.success === false) {
        throw new Error(
          response.data.message || "Unable to submit reply."
        );
      }

      setSuccessMessage(
        "Your reply has been saved successfully."
      );

      setSelectedReview(null);
      setReplyText("");

      await Promise.all([
        fetchReviews(),
        fetchReviewStats(),
      ]);
    } catch (err) {
      console.error(
        "Reply submission error:",
        err.response?.data || err
      );

      setReplyError(
        err.response?.data?.message ||
          err.message ||
          "Failed to submit reply."
      );
    } finally {
      setReplyLoading(false);
    }
  };

  // RATING BREAKDOWN SUPPORTS OBJECT OR ARRAY
  const ratingCounts = useMemo(() => {
    const breakdown = stats.ratingBreakdown || {};

    if (Array.isArray(breakdown)) {
      return breakdown.reduce((acc, item) => {
        const rating = Number(item.rating);
        acc[rating] = Number(item.count) || 0;
        return acc;
      }, {});
    }

    return breakdown;
  }, [stats.ratingBreakdown]);

  const getRatingCount = (rating) => {
    return Number(
      ratingCounts[rating] ??
        ratingCounts[String(rating)] ??
        0
    );
  };

  const getRatingPercentage = (rating) => {
    if (!stats.totalReviews) return 0;

    return Math.round(
      (getRatingCount(rating) / stats.totalReviews) * 100
    );
  };

  const displayedReviews = reviews;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Customer Reviews
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage customer feedback and respond to reviews.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              fetchReviews();
              fetchReviewStats();
            }}
            disabled={loading || statsLoading}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={
                loading || statsLoading ? "animate-spin" : ""
              }
            />
            Refresh
          </button>
        </div>

        {/* SUCCESS MESSAGE */}
        {successMessage && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <span>{successMessage}</span>

            <button
              type="button"
              onClick={() => setSuccessMessage("")}
              aria-label="Close success message"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {/* STATISTICS */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            icon={MessageSquare}
            title="Total Reviews"
            value={statsLoading ? "..." : stats.totalReviews}
            subtitle="Reviews received from customers"
          />

          <StatCard
            icon={Star}
            title="Average Rating"
            value={statsLoading ? "..." : stats.averageRating}
            subtitle="Average customer satisfaction"
          />

          <StatCard
            icon={Clock}
            title="Pending Replies"
            value={statsLoading ? "..." : stats.pendingReplies}
            subtitle="Reviews waiting for your response"
          />
        </div>

        {/* RATING BREAKDOWN */}
        <div className="mb-7 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            Rating Breakdown
          </h2>

          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div
                key={rating}
                className="flex items-center gap-3"
              >
                <div className="flex w-12 items-center gap-1 text-sm text-gray-600">
                  {rating}
                  <Star
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                </div>

                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-500"
                    style={{
                      width: `${getRatingPercentage(rating)}%`,
                    }}
                  />
                </div>

                <span className="w-10 text-right text-sm text-gray-500">
                  {getRatingCount(rating)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* FILTERS */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                handleSearchChange(e.target.value)
              }
              placeholder="Search reviews or customers..."
              className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <select
            value={ratingFilter}
            onChange={(e) =>
              handleRatingChange(e.target.value)
            }
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-orange-400"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        {/* REVIEWS LIST */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white">
              <LoaderCircle
                size={30}
                className="animate-spin text-orange-500"
              />
              <p className="mt-3 text-sm text-gray-500">
                Loading reviews...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="text-sm text-red-600">{error}</p>

              <button
                type="button"
                onClick={fetchReviews}
                className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : displayedReviews.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white px-5 py-14 text-center">
              <MessageSquare
                size={38}
                className="mx-auto text-gray-300"
              />

              <h3 className="mt-3 font-semibold text-gray-800">
                No reviews found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                No customer reviews match your current filters.
              </p>
            </div>
          ) : (
            displayedReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                {/* CUSTOMER DETAILS */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                      {review.profileImage ? (
                        <img
                          src={review.profileImage}
                          alt={review.customer || "Customer"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        getInitials(review.customer) || (
                          <UserRound size={20} />
                        )
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {review.customer || "Customer"}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <StarRating rating={review.rating} />

                        <span className="text-xs text-gray-400">
                          {formatDate(review.date)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Utensils size={14} />
                    <span>{review.food || "Food item"}</span>
                  </div>
                </div>

                {/* COMMENT */}
                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                  {review.comment}
                </p>

                {/* REVIEW FOOTER */}
                <div className="mt-4 flex flex-col justify-between gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
                  <span className="text-xs text-gray-500">
                    <span className="font-medium text-gray-700">
                      {Number(review.helpful) || 0}
                    </span>{" "}
                    people found this helpful
                  </span>

                  <button
                    type="button"
                    onClick={() => openReplyModal(review)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
                  >
                    <MessageSquare size={16} />
                    {review.reply ? "Edit Reply" : "Reply to Review"}
                  </button>
                </div>

                {/* EXISTING OWNER REPLY */}
                {review.reply && (
                  <div className="mt-4 rounded-lg border border-orange-100 bg-orange-50/60 p-4">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-orange-700">
                      Your Response
                    </p>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                      {review.reply}
                    </p>

                    {review.repliedAt && (
                      <p className="mt-2 text-xs text-gray-400">
                        Replied on {formatDate(review.repliedAt)}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        {!loading && !error && displayedReviews.length > 0 && (
          <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() =>
                  setPage((current) => current - 1)
                }
                className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((current) => current + 1)
                }
                className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* REPLY MODAL */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedReview.reply
                    ? "Edit Reply"
                    : "Reply to Review"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Respond to your customer's feedback.
                </p>
              </div>

              <button
                type="button"
                onClick={closeReplyModal}
                disabled={replyLoading}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* CUSTOMER REVIEW PREVIEW */}
            <div className="mb-5 rounded-lg bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-800">
                {selectedReview.customer || "Customer"}
              </p>

              <div className="mt-2">
                <StarRating
                  rating={selectedReview.rating}
                  size={14}
                />
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {selectedReview.comment}
              </p>
            </div>

            <form onSubmit={handleReplySubmit}>
              <label
                htmlFor="reviewReply"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Your Reply
              </label>

              <textarea
                id="reviewReply"
                rows={5}
                maxLength={1000}
                value={replyText}
                onChange={(e) =>
                  setReplyText(e.target.value)
                }
                placeholder="Write a polite response to your customer..."
                className="w-full resize-none rounded-lg border border-gray-200 p-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />

              <div className="mt-1 flex justify-between text-xs text-gray-400">
                <span>Maximum 1000 characters</span>
                <span>{replyText.length}/1000</span>
              </div>

              {replyError && (
                <p className="mt-3 text-sm text-red-600">
                  {replyError}
                </p>
              )}

              <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeReplyModal}
                  disabled={replyLoading}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    replyLoading || !replyText.trim()
                  }
                  className="flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {replyLoading ? (
                    <>
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Save Reply
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
