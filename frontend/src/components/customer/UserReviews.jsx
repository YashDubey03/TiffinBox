
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  ArrowLeft,
  MessageSquare,
  Edit3,
  Trash2,
  Plus,
  X,
  CheckCircle2,
  Clock,
  Utensils,
  Store,
  ThumbsUp,
  Send,
  Award,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_user_reviews";

const initialReviews = [
  {
    id: 1,
    kitchenName: "Maa Ka Kitchen",
    foodName: "Homestyle Veg Thali",
    foodId: "101",
    kitchenId: "1",
    rating: 5,
    comment:
      "Absolutely delicious food! It tasted just like homemade food. The portions were generous and everything was fresh.",
    date: "2026-12-03",
    status: "Published",
    helpful: 12,
  },
  {
    id: 2,
    kitchenName: "South Spice Kitchen",
    foodName: "Masala Dosa",
    foodId: "102",
    kitchenId: "3",
    rating: 4,
    comment:
      "Great taste and crispy dosa. The sambar was also very good. Would definitely order again.",
    date: "2026-12-01",
    status: "Published",
    helpful: 8,
  },
  {
    id: 3,
    kitchenName: "Healthy Bites",
    foodName: "Protein Power Bowl",
    foodId: "103",
    kitchenId: "2",
    rating: 5,
    comment:
      "Perfect healthy meal. Fresh ingredients and a good quantity of protein.",
    date: "2026-11-29",
    status: "Pending",
    helpful: 0,
  },
];

const completedOrders = [
  {
    id: "TB1021",
    kitchenName: "Daily Dabba House",
    foodName: "Regular Dabba",
    foodId: "108",
    kitchenId: "4",
    date: "2026-12-02",
  },
  {
    id: "TB1018",
    kitchenName: "The Punjabi Tadka",
    foodName: "Chole Bhature",
    foodId: "107",
    kitchenId: "5",
    date: "2026-11-30",
  },
  {
    id: "TB1015",
    kitchenName: "Maa Ka Kitchen",
    foodName: "Dal Tadka Rice",
    foodId: "105",
    kitchenId: "1",
    date: "2026-11-28",
  },
];

const filters = ["All", "Published", "Pending"];

function StarRating({ rating, interactive = false, onChange, size = 18 }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onChange?.(star)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          <Star
            size={size}
            className={
              star <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-100 text-gray-300"
            }
          />
        </button>
      ))}
    </div>
  );
}

export default function UserReviews() {
  const [reviews, setReviews] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    kitchenName: "",
    foodName: "",
    foodId: "",
    kitchenId: "",
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch {
        setReviews(initialReviews);
      }
    } else {
      setReviews(initialReviews);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialReviews));
    }
  }, []);

  const saveReviews = (updated) => {
    setReviews(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const publishedCount = reviews.filter(
    (review) => review.status === "Published"
  ).length;

  const pendingCount = reviews.filter(
    (review) => review.status === "Pending"
  ).length;

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  const filteredReviews = useMemo(() => {
    if (activeFilter === "All") return reviews;

    return reviews.filter(
      (review) => review.status === activeFilter
    );
  }, [reviews, activeFilter]);

  const openAddForm = (order = null) => {
    setEditingId(null);

    setFormData({
      kitchenName: order?.kitchenName || "",
      foodName: order?.foodName || "",
      foodId: order?.foodId || "",
      kitchenId: order?.kitchenId || "",
      rating: 5,
      comment: "",
    });

    setShowForm(true);
    setMessage("");
  };

  const openEditForm = (review) => {
    setEditingId(review.id);

    setFormData({
      kitchenName: review.kitchenName,
      foodName: review.foodName,
      foodId: review.foodId,
      kitchenId: review.kitchenId,
      rating: review.rating,
      comment: review.comment,
    });

    setShowForm(true);
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.comment.trim()) {
      setMessage("Please write your review before submitting.");
      return;
    }

    if (formData.rating < 1 || formData.rating > 5) {
      setMessage("Please select a rating.");
      return;
    }

    if (editingId !== null) {
      const updated = reviews.map((review) =>
        review.id === editingId
          ? {
              ...review,
              rating: formData.rating,
              comment: formData.comment.trim(),
            }
          : review
      );

      saveReviews(updated);
      setMessage("Your review has been updated.");
    } else {
      const newReview = {
        ...formData,
        id: Date.now(),
        comment: formData.comment.trim(),
        date: new Date().toISOString().slice(0, 10),
        status: "Pending",
        helpful: 0,
      };

      saveReviews([newReview, ...reviews]);
      setMessage("Your review has been submitted for review.");
    }

    setShowForm(false);
    setEditingId(null);
  };

  const deleteReview = (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    saveReviews(reviews.filter((review) => review.id !== id));
    setMessage("Review deleted successfully.");
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
              🍱
            </div>
            <span className="text-xl font-bold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <Link
            to="/user/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-green-600">
              My Account / Reviews & Ratings
            </p>
            <h1 className="text-3xl font-bold text-gray-900">
              My Reviews & Ratings
            </h1>
            <p className="mt-2 text-gray-500">
              Share your experience and help others discover great homemade food.
            </p>
          </div>

          <button
            onClick={() => openAddForm()}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <Plus size={18} />
            Write a Review
          </button>
        </div>

        {/* Feedback */}
        {message && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} />
              {message}
            </span>
            <button onClick={() => setMessage("")} aria-label="Dismiss">
              <X size={17} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Total Reviews</p>
              <MessageSquare className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {reviews.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Average Rating</p>
              <Star className="fill-yellow-400 text-yellow-400" size={22} />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <h2 className="text-3xl font-bold text-gray-900">
                {averageRating}
              </h2>
              <StarRating rating={Math.round(Number(averageRating))} size={15} />
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Published</p>
              <CheckCircle2 className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {publishedCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Pending</p>
              <Clock className="text-orange-500" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {pendingCount}
            </h2>
          </div>
        </div>

        {/* Write review form */}
        {showForm && (
          <section className="mb-8 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId !== null ? "Edit Your Review" : "Write a Review"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Tell us about your food and kitchen experience.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Cloud Kitchen
                  </label>
                  <input
                    value={formData.kitchenName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        kitchenName: e.target.value,
                      }))
                    }
                    placeholder="Kitchen name"
                    disabled={editingId !== null}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Food Item
                  </label>
                  <input
                    value={formData.foodName}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        foodName: e.target.value,
                      }))
                    }
                    placeholder="Food item name"
                    disabled={editingId !== null}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 disabled:bg-gray-50"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Your Rating
                </label>

                <div className="flex items-center gap-3">
                  <StarRating
                    rating={formData.rating}
                    interactive
                    onChange={(rating) =>
                      setFormData((prev) => ({ ...prev, rating }))
                    }
                    size={30}
                  />
                  <span className="text-sm font-semibold text-gray-600">
                    {formData.rating} / 5
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  {[
                    "",
                    "Poor",
                    "Fair",
                    "Good",
                    "Very Good",
                    "Excellent",
                  ][formData.rating]}
                </p>
              </div>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Your Experience *
                </label>
                <textarea
                  rows={4}
                  value={formData.comment}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  placeholder="What did you like or dislike about your order?"
                  maxLength={500}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  required
                />
                <p className="mt-1 text-right text-xs text-gray-400">
                  {formData.comment.length}/500 characters
                </p>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <Send size={17} />
                  {editingId !== null ? "Update Review" : "Submit Review"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Completed orders for review */}
        <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <Award size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Orders You Can Review
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Share feedback about your completed orders.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {completedOrders.map((order) => {
              const alreadyReviewed = reviews.some(
                (review) =>
                  review.foodId === order.foodId &&
                  review.kitchenId === order.kitchenId
              );

              return (
                <div
                  key={order.id}
                  className="rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Utensils size={14} />
                    Order #{order.id}
                  </div>

                  <h3 className="mt-3 font-bold text-gray-900">
                    {order.foodName}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {order.kitchenName}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Delivered: {formatDate(order.date)}
                  </p>

                  {alreadyReviewed ? (
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-green-700">
                      <CheckCircle2 size={14} />
                      Reviewed
                    </span>
                  ) : (
                    <button
                      onClick={() => openAddForm(order)}
                      className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                      <Plus size={15} />
                      Write Review
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Review list */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Your Reviews
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your feedback.
              </p>
            </div>

            <div className="flex gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeFilter === filter
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <MessageSquare size={30} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">
                No reviews found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Your reviews will appear here when you submit feedback.
              </p>
              <button
                onClick={() => openAddForm()}
                className="mt-5 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Write Your First Review
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredReviews.map((review) => (
                <article key={review.id} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                        <Store size={22} />
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {review.kitchenName}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {review.foodName}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-3">
                          <StarRating rating={review.rating} size={16} />
                          <span className="text-xs text-gray-400">
                            {formatDate(review.date)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        review.status === "Published"
                          ? "bg-green-50 text-green-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {review.status === "Published"
                        ? "Published"
                        : "Pending Approval"}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-gray-600">
                    {review.comment}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <ThumbsUp size={14} />
                      {review.helpful || 0} people found this helpful
                    </div>

                    <div className="flex gap-4">
                      <Link
                        to={`/user/food/${review.foodId}`}
                        className="text-xs font-semibold text-green-700 hover:text-green-800"
                      >
                        View Food
                      </Link>

                      <button
                        onClick={() => openEditForm(review)}
                        className="flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-green-700"
                      >
                        <Edit3 size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => deleteReview(review.id)}
                        className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Footer info */}
        <div className="mt-7 rounded-2xl border border-green-100 bg-green-50 p-5">
          <div className="flex items-start gap-3">
            <Star className="mt-1 fill-yellow-400 text-yellow-400" size={21} />
            <div>
              <h3 className="font-semibold text-green-900">
                Your feedback makes a difference
              </h3>
              <p className="mt-1 text-sm text-green-800">
                Honest reviews help other customers choose the right cloud
                kitchen and encourage kitchen owners to improve their service.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
