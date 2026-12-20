
import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Clock,
  IndianRupee,
  CheckCircle2,
  XCircle,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  Eye,
  X,
  MapPin,
  Utensils,
  CreditCard,
  Receipt,
  ChevronRight,
  CalendarCheck,
  Package,
  Wallet,
  TrendingUp,
  AlertCircle,
  Filter,
  Download,
} from "lucide-react";

const initialSubscriptions = [
  {
    id: "SUB-1001",
    kitchen: "Maa Ki Rasoi",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=200",
    plan: "Monthly Plan",
    type: "Monthly",
    status: "Active",
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    renewalDate: "2027-01-01",
    mealsPerDay: 2,
    totalMeals: 62,
    deliveredMeals: 40,
    price: 3500,
    paymentMethod: "UPI",
    transactionId: "TXN987654321",
    paymentStatus: "Paid",
    address: "Vijay Nagar, Indore, Madhya Pradesh",
    preferences: ["Vegetarian", "Less Spicy"],
    schedule: "Lunch & Dinner",
    orderHistory: [
      { date: "2026-12-01", meal: "Lunch + Dinner", status: "Delivered", amount: 117 },
      { date: "2026-12-02", meal: "Lunch + Dinner", status: "Delivered", amount: 117 },
      { date: "2026-12-03", meal: "Lunch + Dinner", status: "Delivered", amount: 117 },
    ],
    paymentHistory: [
      {
        id: "TXN987654321",
        date: "2026-12-01",
        amount: 3500,
        method: "UPI",
        status: "Success",
      },
    ],
  },
  {
    id: "SUB-1002",
    kitchen: "Healthy Tiffin Hub",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200",
    plan: "Weekly Plan",
    type: "Weekly",
    status: "Completed",
    startDate: "2026-11-10",
    endDate: "2026-11-16",
    renewalDate: null,
    mealsPerDay: 1,
    totalMeals: 7,
    deliveredMeals: 7,
    price: 850,
    paymentMethod: "Card",
    transactionId: "TXN123456789",
    paymentStatus: "Paid",
    address: "Palasia, Indore, Madhya Pradesh",
    preferences: ["High Protein", "Less Oil"],
    schedule: "Lunch",
    orderHistory: [
      { date: "2026-11-10", meal: "Lunch", status: "Delivered", amount: 121 },
      { date: "2026-11-11", meal: "Lunch", status: "Delivered", amount: 121 },
      { date: "2026-11-12", meal: "Lunch", status: "Delivered", amount: 121 },
    ],
    paymentHistory: [
      {
        id: "TXN123456789",
        date: "2026-11-10",
        amount: 850,
        method: "Card",
        status: "Success",
      },
    ],
  },
  {
    id: "SUB-1003",
    kitchen: "Ghar Ka Khana",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200",
    plan: "Daily Plan",
    type: "Daily",
    status: "Cancelled",
    startDate: "2026-10-05",
    endDate: "2026-10-05",
    renewalDate: null,
    mealsPerDay: 1,
    totalMeals: 1,
    deliveredMeals: 0,
    price: 150,
    paymentMethod: "COD",
    transactionId: "COD1003001",
    paymentStatus: "Refunded",
    address: "Bhawarkua, Indore, Madhya Pradesh",
    preferences: ["Vegetarian"],
    schedule: "Dinner",
    orderHistory: [],
    paymentHistory: [
      {
        id: "COD1003001",
        date: "2026-10-05",
        amount: 150,
        method: "COD",
        status: "Refunded",
      },
    ],
  },
];

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Completed: "bg-blue-100 text-blue-700",
  Cancelled: "bg-red-100 text-red-700",
  Paused: "bg-amber-100 text-amber-700",
  Expired: "bg-gray-100 text-gray-600",
};

const formatDate = (date) =>
  new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatPrice = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

export default function MySubscriptions() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("All");
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [detailTab, setDetailTab] = useState("Overview");
  const [confirmAction, setConfirmAction] = useState(null);

  const today = new Date("2026-12-21T00:00:00");

  const stats = useMemo(() => {
    const active = subscriptions.filter(
      (s) => s.status === "Active"
    ).length;

    const completed = subscriptions.filter(
      (s) => s.status === "Completed"
    ).length;

    const spent = subscriptions
      .filter((s) => s.paymentStatus === "Paid")
      .reduce((sum, s) => sum + s.price, 0);

    return {
      total: subscriptions.length,
      active,
      completed,
      spent,
    };
  }, [subscriptions]);

  const filteredSubscriptions = subscriptions.filter((sub) => {
    const matchesSearch =
      sub.kitchen.toLowerCase().includes(search.toLowerCase()) ||
      sub.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || sub.status === statusFilter;

    const matchesType =
      typeFilter === "All" || sub.type === typeFilter;

    const matchesTab =
      activeTab === "All" ||
      (activeTab === "Ongoing" &&
        ["Active", "Paused"].includes(sub.status)) ||
      (activeTab === "Past" &&
        ["Completed", "Cancelled", "Expired"].includes(sub.status));

    return matchesSearch && matchesStatus && matchesType && matchesTab;
  });

  const getRemainingDays = (endDate) => {
    const end = new Date(endDate + "T00:00:00");
    return Math.max(
      0,
      Math.ceil((end - today) / (1000 * 60 * 60 * 24))
    );
  };

  const handleAction = (id, action) => {
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id !== id) return sub;

        let updated = { ...sub };

        if (action === "Pause") updated.status = "Paused";
        if (action === "Resume") updated.status = "Active";
        if (action === "Cancel") updated.status = "Cancelled";

        return updated;
      })
    );

    const updated = subscriptions.find((s) => s.id === id);

    console.log("Subscription Action:", {
      subscriptionId: id,
      action,
      previousStatus: updated?.status,
      updatedStatus:
        action === "Pause"
          ? "Paused"
          : action === "Resume"
          ? "Active"
          : "Cancelled",
    });

    setSelectedSubscription((prev) =>
      prev && prev.id === id
        ? {
            ...prev,
            status:
              action === "Pause"
                ? "Paused"
                : action === "Resume"
                ? "Active"
                : "Cancelled",
          }
        : prev
    );

    setConfirmAction(null);
  };

  const openDetails = (sub) => {
    setSelectedSubscription(sub);
    setDetailTab("Overview");
  };

  const exportPayments = (sub) => {
    const rows = [
      ["Transaction ID", "Date", "Amount", "Method", "Status"],
      ...sub.paymentHistory.map((p) => [
        p.id,
        p.date,
        p.amount,
        p.method,
        p.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${sub.id}-payments.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              My Subscriptions
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your meal plans, payments and subscription history.
            </p>
          </div>

          <button
            onClick={() => (window.location.href = "/user/kitchens")}
            className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Explore Kitchens
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Total Subscriptions",
              value: stats.total,
              icon: Package,
              color: "bg-blue-50 text-blue-600",
            },
            {
              title: "Active Subscriptions",
              value: stats.active,
              icon: CheckCircle2,
              color: "bg-green-50 text-green-600",
            },
            {
              title: "Completed Plans",
              value: stats.completed,
              icon: CalendarCheck,
              color: "bg-purple-50 text-purple-600",
            },
            {
              title: "Total Amount Spent",
              value: formatPrice(stats.spent),
              icon: Wallet,
              color: "bg-orange-50 text-orange-600",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {item.value}
                    </h2>
                  </div>
                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subscription List */}
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="text-lg font-bold text-gray-900">
              Subscription History
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              All your current and previous meal subscriptions.
            </p>

            {/* Tabs */}
            <div className="mt-5 flex gap-5 overflow-x-auto border-b border-gray-100">
              {["All", "Ongoing", "Past"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-2 pb-3 text-sm font-semibold ${
                    activeTab === tab
                      ? "border-orange-600 text-orange-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search and Filters */}
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="relative">
                <Search
                  className="absolute left-3 top-3 text-gray-400"
                  size={18}
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search kitchen or subscription ID..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Expired">Expired</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Plan Types</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
          </div>

          {/* Subscription Cards */}
          <div className="space-y-4 p-5">
            {filteredSubscriptions.length === 0 ? (
              <div className="py-14 text-center">
                <Package className="mx-auto text-gray-300" size={45} />
                <h3 className="mt-3 font-semibold text-gray-800">
                  No subscriptions found
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try changing your search or filters.
                </p>
              </div>
            ) : (
              filteredSubscriptions.map((sub) => {
                const remaining = getRemainingDays(sub.endDate);
                const progress =
                  sub.totalMeals > 0
                    ? Math.min(
                        100,
                        (sub.deliveredMeals / sub.totalMeals) * 100
                      )
                    : 0;

                return (
                  <div
                    key={sub.id}
                    className="rounded-2xl border border-gray-200 p-4 transition hover:border-orange-200 hover:shadow-sm md:p-5"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex gap-4">
                        <img
                          src={sub.image}
                          alt={sub.kitchen}
                          className="h-16 w-16 rounded-xl object-cover"
                        />

                        <div>
                          <h3 className="font-bold text-gray-900">
                            {sub.kitchen}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            {sub.plan} · {sub.id}
                          </p>
                          <span
                            className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[sub.status]
                            }`}
                          >
                            {sub.status}
                          </span>
                        </div>
                      </div>

                      <div className="lg:text-right">
                        <p className="text-xs text-gray-500">
                          Subscription Amount
                        </p>
                        <p className="mt-1 text-xl font-bold text-gray-900">
                          {formatPrice(sub.price)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {sub.type} subscription
                        </p>
                      </div>
                    </div>

                    <div className="my-5 grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4 md:grid-cols-4">
                      <div>
                        <p className="text-xs text-gray-500">Start Date</p>
                        <p className="mt-1 text-sm font-semibold">
                          {formatDate(sub.startDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">End Date</p>
                        <p className="mt-1 text-sm font-semibold">
                          {formatDate(sub.endDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">Meals Per Day</p>
                        <p className="mt-1 text-sm font-semibold">
                          {sub.mealsPerDay} Meals
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          {sub.status === "Active"
                            ? "Days Remaining"
                            : "Meals Delivered"}
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {sub.status === "Active"
                            ? `${remaining} Days`
                            : `${sub.deliveredMeals}/${sub.totalMeals}`}
                        </p>
                      </div>
                    </div>

                    <div className="mb-5">
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-gray-500">
                          Meal Delivery Progress
                        </span>
                        <span className="font-semibold text-gray-700">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-orange-500 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                      <p className="text-xs text-gray-500">
                        Payment:{" "}
                        <span className="font-semibold text-green-600">
                          {sub.paymentStatus}
                        </span>
                      </p>

                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => openDetails(sub)}
                          className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium hover:bg-gray-50"
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                        {sub.status === "Active" && (
                          <button
                            onClick={() =>
                              setConfirmAction({
                                id: sub.id,
                                action: "Pause",
                              })
                            }
                            className="flex items-center gap-2 rounded-lg border border-amber-200 px-3 py-2 text-sm font-medium text-amber-700 hover:bg-amber-50"
                          >
                            <PauseCircle size={16} />
                            Pause
                          </button>
                        )}

                        {sub.status === "Paused" && (
                          <button
                            onClick={() =>
                              handleAction(sub.id, "Resume")
                            }
                            className="flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                          >
                            <PlayCircle size={16} />
                            Resume
                          </button>
                        )}

                        {sub.status === "Active" && (
                          <button
                            onClick={() =>
                              setConfirmAction({
                                id: sub.id,
                                action: "Cancel",
                              })
                            }
                            className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                          >
                            <XCircle size={16} />
                            Cancel
                          </button>
                        )}

                        {["Completed", "Cancelled", "Expired"].includes(
                          sub.status
                        ) && (
                          <button
                            onClick={() => {
                              console.log("Renew Subscription:", sub.id);
                              alert(
                                "Renewal request logged. Connect the renewal API to complete the process."
                              );
                            }}
                            className="flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-medium text-white hover:bg-orange-700"
                          >
                            <RefreshCw size={16} />
                            Renew
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedSubscription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 md:p-6">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Subscription Details
                </h2>
                <p className="text-xs text-gray-500">
                  {selectedSubscription.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedSubscription(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-4">
                <img
                  src={selectedSubscription.image}
                  alt={selectedSubscription.kitchen}
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-bold text-gray-900">
                    {selectedSubscription.kitchen}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selectedSubscription.plan}
                  </p>
                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[selectedSubscription.status]
                    }`}
                  >
                    {selectedSubscription.status}
                  </span>
                </div>
              </div>

              {/* Detail Tabs */}
              <div className="mt-6 flex gap-5 overflow-x-auto border-b">
                {["Overview", "Orders", "Payments"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setDetailTab(tab)}
                    className={`border-b-2 pb-3 text-sm font-semibold ${
                      detailTab === tab
                        ? "border-orange-600 text-orange-600"
                        : "border-transparent text-gray-500"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {detailTab === "Overview" && (
                <div className="mt-5 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      ["Plan", selectedSubscription.plan],
                      ["Amount", formatPrice(selectedSubscription.price)],
                      ["Start Date", formatDate(selectedSubscription.startDate)],
                      ["End Date", formatDate(selectedSubscription.endDate)],
                      ["Meals Per Day", selectedSubscription.mealsPerDay],
                      ["Schedule", selectedSubscription.schedule],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-xl bg-gray-50 p-3"
                      >
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="mt-1 text-sm font-semibold text-gray-900">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-bold">Food Preferences</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSubscription.preferences.map((pref) => (
                        <span
                          key={pref}
                          className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700"
                        >
                          {pref}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-2 flex items-center gap-2 text-sm font-bold">
                      <MapPin size={16} /> Delivery Address
                    </h4>
                    <p className="rounded-xl bg-gray-50 p-3 text-sm text-gray-600">
                      {selectedSubscription.address}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-2 flex items-center gap-2 text-sm font-bold">
                      <CreditCard size={16} /> Payment Information
                    </h4>
                    <div className="rounded-xl bg-gray-50 p-3 text-sm">
                      <p>
                        Method:{" "}
                        <strong>{selectedSubscription.paymentMethod}</strong>
                      </p>
                      <p className="mt-2 break-all">
                        Transaction ID:{" "}
                        <strong>{selectedSubscription.transactionId}</strong>
                      </p>
                      <p className="mt-2">
                        Status:{" "}
                        <strong className="text-green-600">
                          {selectedSubscription.paymentStatus}
                        </strong>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === "Orders" && (
                <div className="mt-5 space-y-3">
                  <h4 className="font-bold text-gray-900">
                    Meal Delivery History
                  </h4>

                  {selectedSubscription.orderHistory.length === 0 ? (
                    <p className="py-8 text-center text-sm text-gray-500">
                      No meal orders found.
                    </p>
                  ) : (
                    selectedSubscription.orderHistory.map((order, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-xl border p-4"
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {order.meal}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {formatDate(order.date)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            {formatPrice(order.amount)}
                          </p>
                          <span className="text-xs font-medium text-green-600">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                  <p className="text-xs text-gray-400">
                    This is sample order history. Connect the orders API to
                    display all actual deliveries.
                  </p>
                </div>
              )}

              {detailTab === "Payments" && (
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900">
                      Payment History
                    </h4>
                    <button
                      onClick={() => exportPayments(selectedSubscription)}
                      className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-gray-50"
                    >
                      <Download size={15} />
                      Export CSV
                    </button>
                  </div>

                  {selectedSubscription.paymentHistory.map((payment) => (
                    <div
                      key={payment.id}
                      className="rounded-xl border p-4"
                    >
                      <div className="flex justify-between gap-3">
                        <div>
                          <p className="font-semibold">
                            {formatPrice(payment.amount)}
                          </p>
                          <p className="mt-1 break-all text-xs text-gray-500">
                            {payment.id}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {formatDate(payment.date)} · {payment.method}
                          </p>
                        </div>
                        <span
                          className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${
                            payment.status === "Success"
                              ? "bg-green-100 text-green-700"
                              : payment.status === "Refunded"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedSubscription(null)}
                  className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <AlertCircle size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              {confirmAction.action} Subscription?
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to {confirmAction.action.toLowerCase()} this
              subscription ({confirmAction.id})?
              {confirmAction.action === "Cancel" &&
                " Cancellation and refunds may be subject to the kitchen's policy."}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="rounded-lg border px-4 py-2 text-sm font-semibold"
              >
                Go Back
              </button>
              <button
                onClick={() =>
                  handleAction(
                    confirmAction.id,
                    confirmAction.action
                  )
                }
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
