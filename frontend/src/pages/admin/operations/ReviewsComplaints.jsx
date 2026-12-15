
import { useMemo, useState } from "react";
import {
  Star,
  Search,
  Eye,
  X,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Clock,
  Flag,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Download,
  RefreshCw,
  ThumbsUp,
  User,
  Store,
  CalendarDays,
  Filter,
} from "lucide-react";

const initialReviews = [
  {
    id: "REV001",
    customer: "Aarav Sharma",
    kitchen: "Homely Kitchen",
    orderId: "ORD001",
    rating: 5,
    type: "Review",
    title: "Excellent homemade food",
    message:
      "The food was fresh, tasty and properly packed. Delivery was also on time. Highly recommended!",
    status: "Published",
    date: "15 Dec 2026",
    reply: "Thank you for your valuable feedback!",
    reported: false,
  },
  {
    id: "REV002",
    customer: "Priya Singh",
    kitchen: "Healthy Tiffins",
    orderId: "ORD002",
    rating: 2,
    type: "Complaint",
    title: "Late delivery",
    message:
      "My lunch arrived much later than the expected delivery time. The food was also cold.",
    status: "Under Review",
    date: "15 Dec 2026",
    reply: "",
    reported: false,
  },
  {
    id: "REV003",
    customer: "Rahul Gupta",
    kitchen: "Daily Dabba",
    orderId: "ORD003",
    rating: 1,
    type: "Complaint",
    title: "Wrong food delivered",
    message:
      "I ordered a regular thali but received a completely different item. Please resolve this issue.",
    status: "Open",
    date: "14 Dec 2026",
    reply: "",
    reported: true,
  },
  {
    id: "REV004",
    customer: "Neha Jain",
    kitchen: "Maa Ki Rasoi",
    orderId: "ORD004",
    rating: 4,
    type: "Review",
    title: "Good quality and taste",
    message:
      "The food quality is good and portions are sufficient. Would appreciate more menu variety.",
    status: "Published",
    date: "14 Dec 2026",
    reply: "We will keep improving our menu. Thank you!",
    reported: false,
  },
  {
    id: "REV005",
    customer: "Karan Mehta",
    kitchen: "Fresh Meal Box",
    orderId: "ORD005",
    rating: 1,
    type: "Complaint",
    title: "Food quality issue",
    message:
      "The food did not seem fresh. I am not satisfied with the quality and would like the team to investigate.",
    status: "Open",
    date: "13 Dec 2026",
    reply: "",
    reported: true,
  },
  {
    id: "REV006",
    customer: "Pooja Verma",
    kitchen: "Spice Junction",
    orderId: "ORD006",
    rating: 5,
    type: "Review",
    title: "Amazing experience",
    message:
      "Loved the taste and packaging. The kitchen provides great value for money.",
    status: "Published",
    date: "13 Dec 2026",
    reply: "We are glad you enjoyed your meal!",
    reported: false,
  },
  {
    id: "REV007",
    customer: "Ankit Patel",
    kitchen: "Homely Kitchen",
    orderId: "ORD007",
    rating: 3,
    type: "Review",
    title: "Average experience",
    message:
      "Food was okay, but the quantity could be improved. Overall an average experience.",
    status: "Hidden",
    date: "12 Dec 2026",
    reply: "",
    reported: false,
  },
  {
    id: "REV008",
    customer: "Riya Sharma",
    kitchen: "Healthy Tiffins",
    orderId: "ORD008",
    rating: 2,
    type: "Complaint",
    title: "Subscription issue",
    message:
      "My subscription meal was not delivered today. I tried contacting the kitchen but did not receive a response.",
    status: "Resolved",
    date: "12 Dec 2026",
    reply: "The missed meal has been reviewed by the kitchen.",
    reported: false,
  },
];

const statusStyles = {
  Published: "bg-green-100 text-green-700",
  Open: "bg-red-100 text-red-700",
  "Under Review": "bg-amber-100 text-amber-700",
  Resolved: "bg-blue-100 text-blue-700",
  Hidden: "bg-gray-100 text-gray-600",
};

const StatusBadge = ({ status }) => (
  <span
    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
      statusStyles[status] || "bg-gray-100 text-gray-600"
    }`}
  >
    {status}
  </span>
);

function RatingStars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={15}
          className={
            star <= rating
              ? "fill-amber-400 text-amber-400"
              : "text-gray-300"
          }
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-gray-600">
        {rating}.0
      </span>
    </div>
  );
}

export default function ReviewsComplaints() {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("All");
  const [selectedReview, setSelectedReview] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [adminNote, setAdminNote] = useState("");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState("");

  const pageSize = 6;

  const stats = useMemo(() => {
    const total = reviews.length;
    const complaints = reviews.filter((r) => r.type === "Complaint").length;
    const open = reviews.filter(
      (r) => r.status === "Open" || r.status === "Under Review"
    ).length;
    const resolved = reviews.filter((r) => r.status === "Resolved").length;

    const average =
      total === 0
        ? "0.0"
        : (
            reviews.reduce((sum, review) => sum + review.rating, 0) / total
          ).toFixed(1);

    const reported = reviews.filter((r) => r.reported).length;

    return { total, complaints, open, resolved, average, reported };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        review.id,
        review.customer,
        review.kitchen,
        review.orderId,
        review.title,
        review.message,
      ].some((value) => value.toLowerCase().includes(searchText));

      const matchesType = typeFilter === "All" || review.type === typeFilter;
      const matchesStatus =
        statusFilter === "All" || review.status === statusFilter;
      const matchesRating =
        ratingFilter === "All" || String(review.rating) === ratingFilter;
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Complaints" && review.type === "Complaint") ||
        (activeTab === "Reviews" && review.type === "Review") ||
        (activeTab === "Reported" && review.reported);

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesRating &&
        matchesTab
      );
    });
  }, [
    reviews,
    search,
    typeFilter,
    statusFilter,
    ratingFilter,
    activeTab,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const updateReview = (id, changes) => {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === id ? { ...review, ...changes } : review
      )
    );

    setSelectedReview((prev) =>
      prev && prev.id === id ? { ...prev, ...changes } : prev
    );
  };

  const openDetails = (review) => {
    setSelectedReview(review);
    setReplyText(review.reply || "");
    setAdminNote("");
  };

  const saveReply = () => {
    if (!replyText.trim()) {
      showToast("Please enter a reply first.");
      return;
    }

    updateReview(selectedReview.id, { reply: replyText.trim() });
    showToast("Reply saved successfully.");
  };

  const updateStatus = (review, status) => {
    updateReview(review.id, { status });
    showToast(`Status changed to ${status}.`);
  };

  const toggleReported = (review) => {
    updateReview(review.id, { reported: !review.reported });
    showToast(
      review.reported
        ? "Report flag removed."
        : "Review marked as reported."
    );
  };

  const deleteReview = (review) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${review.id}?`
    );

    if (!confirmed) return;

    setReviews((prev) => prev.filter((item) => item.id !== review.id));
    setSelectedReview(null);
    showToast("Review deleted successfully.");
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setRatingFilter("All");
    setActiveTab("All");
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Review ID",
      "Customer",
      "Kitchen",
      "Order ID",
      "Rating",
      "Type",
      "Title",
      "Message",
      "Status",
      "Date",
      "Reported",
      "Admin Reply",
    ];

    const rows = filteredReviews.map((r) => [
      r.id,
      r.customer,
      r.kitchen,
      r.orderId,
      r.rating,
      r.type,
      r.title,
      r.message,
      r.status,
      r.date,
      r.reported ? "Yes" : "No",
      r.reply,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tiffinbox-reviews-complaints.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const statCards = [
    {
      label: "Total Feedback",
      value: stats.total,
      icon: MessageSquare,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Complaints",
      value: stats.complaints,
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
    },
    {
      label: "Open Issues",
      value: stats.open,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Reported",
      value: stats.reported,
      icon: Flag,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const tabs = ["All", "Reviews", "Complaints", "Reported"];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm text-gray-500">
              <span>Admin</span>
              <span>/</span>
              <span className="text-green-700">Reviews & Complaints</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Reviews & Complaints
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Monitor customer feedback and manage reported issues.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <Download size={17} />
            Export Feedback
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rating overview */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Average Customer Rating
              </p>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-4xl font-bold text-gray-900">
                  {stats.average}
                </span>
                <div>
                  <RatingStars rating={Math.round(Number(stats.average))} />
                  <p className="mt-1 text-xs text-gray-500">
                    Based on {stats.total} feedback records
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-green-50 p-4 sm:min-w-56">
              <div className="flex items-center gap-2 text-green-700">
                <ThumbsUp size={18} />
                <span className="text-sm font-semibold">
                  Feedback overview
                </span>
              </div>
              <p className="mt-2 text-sm text-green-800">
                {stats.resolved} complaints resolved out of {stats.complaints}{" "}
                total complaints.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const count =
              tab === "All"
                ? reviews.length
                : tab === "Reviews"
                  ? reviews.filter((r) => r.type === "Review").length
                  : tab === "Complaints"
                    ? reviews.filter((r) => r.type === "Complaint").length
                    : reviews.filter((r) => r.reported).length;

            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "bg-green-600 text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab}
                <span className="ml-2 text-xs opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-green-600" />
              <h2 className="font-bold text-gray-900">Filter Feedback</h2>
            </div>

            <button
              onClick={resetFilters}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
            >
              <RefreshCw size={15} />
              Reset filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search customer, kitchen, order..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Types</option>
              <option value="Review">Reviews</option>
              <option value="Complaint">Complaints</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Statuses</option>
              <option value="Published">Published</option>
              <option value="Open">Open</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
              <option value="Hidden">Hidden</option>
            </select>

            <select
              value={ratingFilter}
              onChange={(e) => {
                setRatingFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Ratings</option>
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>
                  {rating} Stars
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Feedback Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">Customer Feedback</h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredReviews.length} records found
              </p>
            </div>
            <div className="rounded-lg bg-green-50 p-2 text-green-700">
              <MessageSquare size={19} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Feedback</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Kitchen</th>
                  <th className="px-5 py-4 font-semibold">Rating</th>
                  <th className="px-5 py-4 font-semibold">Type</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedReviews.map((review) => (
                  <tr key={review.id} className="transition hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {review.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {review.id} · {review.orderId}
                      </p>
                      {review.reported && (
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                          <Flag size={12} />
                          Reported
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {review.customer}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {review.kitchen}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <RatingStars rating={review.rating} />
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          review.type === "Complaint"
                            ? "bg-red-50 text-red-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {review.type}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={review.status} />
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {review.date}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => openDetails(review)}
                        title="View feedback details"
                        className="rounded-lg p-2 text-green-700 transition hover:bg-green-50"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {paginatedReviews.length === 0 && (
                  <tr>
                    <td colSpan="8" className="px-5 py-14 text-center">
                      <MessageSquare
                        size={35}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="font-semibold text-gray-700">
                        No feedback found
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
            <p className="text-sm text-gray-500">
              Showing{" "}
              {filteredReviews.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to {Math.min(currentPage * pageSize, filteredReviews.length)} of{" "}
              {filteredReviews.length} records
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white">
                {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setPage((prev) => Math.min(totalPages, prev + 1))
                }
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Review / Complaint Details Modal */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Feedback Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedReview.id} · {selectedReview.orderId}
                </p>
              </div>

              <button
                onClick={() => setSelectedReview(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Feedback type
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {selectedReview.type}
                  </p>
                </div>

                <StatusBadge status={selectedReview.status} />

                <RatingStars rating={selectedReview.rating} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-green-700">
                    <User size={17} />
                    <p className="text-sm font-semibold">Customer</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {selectedReview.customer}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-green-700">
                    <Store size={17} />
                    <p className="text-sm font-semibold">Kitchen</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {selectedReview.kitchen}
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-gray-500">
                  <CalendarDays size={16} />
                  <span className="text-sm">{selectedReview.date}</span>
                </div>
                <h3 className="font-bold text-gray-900">
                  {selectedReview.title}
                </h3>
                <p className="mt-2 rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                  {selectedReview.message}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Admin Reply
                </label>
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a response to the customer..."
                  className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
                <button
                  onClick={saveReply}
                  className="mt-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Save Reply
                </button>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Update Feedback Status
                </label>
                <select
                  value={selectedReview.status}
                  onChange={(e) =>
                    updateStatus(selectedReview, e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                >
                  {["Open", "Under Review", "Resolved", "Published", "Hidden"].map(
                    (status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-gray-800">
                    Reported Content
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Mark this feedback for admin investigation.
                  </p>
                </div>

                <button
                  onClick={() => toggleReported(selectedReview)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold ${
                    selectedReview.reported
                      ? "bg-red-50 text-red-700 hover:bg-red-100"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {selectedReview.reported
                    ? "Remove Report Flag"
                    : "Mark as Reported"}
                </button>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <button
                  onClick={() => deleteReview(selectedReview)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete Feedback
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100 p-5">
              <button
                onClick={() => setSelectedReview(null)}
                className="w-full rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle size={18} className="text-green-400" />
          {toast}
        </div>
      )}
    </div>
  );
}