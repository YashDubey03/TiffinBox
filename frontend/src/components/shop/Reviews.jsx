
import { useMemo, useState } from "react";
import {
  Star,
  Search,
  MessageSquare,
  ThumbsUp,
  Send,
  X,
  Filter,
} from "lucide-react";

const initialReviews = [
  {
    id: 1,
    customer: "Rahul Sharma",
    initials: "RS",
    rating: 5,
    date: "Dec 02, 2026",
    food: "North Indian Monthly Thali",
    comment:
      "Excellent food quality. The meals are fresh, tasty and delivered on time. Highly recommended!",
    helpful: 12,
    reply: "",
  },
  {
    id: 2,
    customer: "Priya Verma",
    initials: "PV",
    rating: 4,
    date: "Dec 01, 2026",
    food: "Regular Veg Thali",
    comment:
      "Good taste and quantity. Would love to see more variety in the weekly menu.",
    helpful: 8,
    reply: "Thank you for your feedback! We will keep adding new dishes.",
  },
  {
    id: 3,
    customer: "Amit Gupta",
    initials: "AG",
    rating: 3,
    date: "Nov 29, 2026",
    food: "Special Lunch Combo",
    comment:
      "Food was good, but the delivery was a little late.",
    helpful: 3,
    reply: "",
  },
  {
    id: 4,
    customer: "Sneha Patel",
    initials: "SP",
    rating: 5,
    date: "Nov 27, 2026",
    food: "Premium Monthly Plan",
    comment:
      "Homemade taste and very hygienic packaging. The subscription is worth the price.",
    helpful: 15,
    reply: "",
  },
  {
    id: 5,
    customer: "Karan Singh",
    initials: "KS",
    rating: 2,
    date: "Nov 25, 2026",
    food: "Regular Veg Thali",
    comment:
      "The food was cold when it arrived. Please improve the packaging.",
    helpful: 2,
    reply: "",
  },
];

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          className={
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [selectedReview, setSelectedReview] = useState(null);
  const [reply, setReply] = useState("");

  const averageRating = useMemo(
    () =>
      reviews.length
        ? (
            reviews.reduce((sum, review) => sum + review.rating, 0) /
            reviews.length
          ).toFixed(1)
        : "0.0",
    [reviews]
  );

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.customer.toLowerCase().includes(search.toLowerCase()) ||
      review.comment.toLowerCase().includes(search.toLowerCase()) ||
      review.food.toLowerCase().includes(search.toLowerCase());

    const matchesRating =
      ratingFilter === "all" ||
      review.rating === Number(ratingFilter);

    return matchesSearch && matchesRating;
  });

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
  }));

  const sendReply = () => {
    if (!reply.trim() || !selectedReview) return;

    setReviews((previous) =>
      previous.map((review) =>
        review.id === selectedReview.id
          ? { ...review, reply: reply.trim() }
          : review
      )
    );

    setSelectedReview(null);
    setReply("");
  };

  const markHelpful = (id) => {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === id
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reviews</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage customer feedback and respond to reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Average Rating</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-4xl font-bold text-gray-900">
              {averageRating}
            </span>
            <div>
              <Stars rating={Math.round(Number(averageRating))} />
              <p className="mt-1 text-xs text-gray-500">
                Based on {reviews.length} reviews
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Reviews</p>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {reviews.length}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Customer feedback received
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Pending Replies</p>
          <p className="mt-3 text-3xl font-bold text-orange-600">
            {reviews.filter((review) => !review.reply).length}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Reviews waiting for your response
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 font-semibold text-gray-900">
            Rating Breakdown
          </h2>

          <div className="space-y-4">
            {ratingCounts.map(({ rating, count }) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="flex w-8 items-center gap-1 text-sm">
                  {rating} <Star size={13} className="fill-yellow-400 text-yellow-400" />
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-yellow-400"
                    style={{
                      width: `${reviews.length ? (count / reviews.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="w-5 text-right text-sm text-gray-500">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer, food or review..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-green-600"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-green-600 sm:w-40"
              >
                <option value="all">All Ratings</option>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} Stars
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-gray-500">
              No reviews found.
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
                      {review.initials}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {review.customer}
                      </h3>
                      <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  <Stars rating={review.rating} />
                </div>

                <p className="mt-4 text-sm leading-6 text-gray-700">
                  {review.comment}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  Ordered: {review.food}
                </p>

                {review.reply && (
                  <div className="mt-4 rounded-lg bg-green-50 p-3">
                    <p className="text-xs font-semibold text-green-800">
                      Your Reply
                    </p>
                    <p className="mt-1 text-sm text-green-900">
                      {review.reply}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4">
                  <button
                    onClick={() => markHelpful(review.id)}
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700"
                  >
                    <ThumbsUp size={16} />
                    Helpful ({review.helpful})
                  </button>

                  <button
                    onClick={() => {
                      setSelectedReview(review);
                      setReply(review.reply || "");
                    }}
                    className="flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-800"
                  >
                    <MessageSquare size={16} />
                    {review.reply ? "Edit Reply" : "Reply"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Reply to Review
              </h2>
              <button
                onClick={() => setSelectedReview(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="font-medium text-gray-800">
                {selectedReview.customer}
              </p>
              <div className="mt-2">
                <Stars rating={selectedReview.rating} />
              </div>
              <p className="mt-2 text-sm text-gray-600">
                {selectedReview.comment}
              </p>
            </div>

            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={4}
              placeholder="Write your response..."
              className="mt-4 w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-green-600"
            />

            <button
              onClick={sendReply}
              disabled={!reply.trim()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 py-3 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />
              Send Reply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}