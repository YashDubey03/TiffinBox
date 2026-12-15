
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Eye,
  Download,
  RefreshCw,
  CheckCircle,
  Clock,
  PauseCircle,
  XCircle,
  CalendarDays,
  RotateCcw,
  X,
} from "lucide-react";

const initialSubscriptions = [
  {
    id: "SUB001",
    customer: "Aarav Sharma",
    phone: "+91 9876543210",
    kitchen: "Homely Kitchen",
    plan: "Monthly",
    meals: "Lunch + Dinner",
    amount: 4500,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    nextBilling: "2026-12-31",
    status: "Active",
    paymentStatus: "Paid",
  },
  {
    id: "SUB002",
    customer: "Priya Singh",
    phone: "+91 9876543211",
    kitchen: "Healthy Tiffins",
    plan: "Weekly",
    meals: "Lunch",
    amount: 1200,
    startDate: "2026-12-10",
    endDate: "2026-12-17",
    nextBilling: "2026-12-17",
    status: "Active",
    paymentStatus: "Paid",
  },
  {
    id: "SUB003",
    customer: "Rahul Gupta",
    phone: "+91 9876543212",
    kitchen: "Daily Dabba",
    plan: "Monthly",
    meals: "Lunch",
    amount: 2800,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    nextBilling: "2026-12-31",
    status: "Paused",
    paymentStatus: "Paid",
  },
  {
    id: "SUB004",
    customer: "Neha Jain",
    phone: "+91 9876543213",
    kitchen: "Maa Ki Rasoi",
    plan: "Quarterly",
    meals: "Lunch + Dinner",
    amount: 12000,
    startDate: "2026-10-01",
    endDate: "2026-12-31",
    nextBilling: "2026-12-31",
    status: "Active",
    paymentStatus: "Paid",
  },
  {
    id: "SUB005",
    customer: "Karan Mehta",
    phone: "+91 9876543214",
    kitchen: "Fresh Meal Box",
    plan: "Weekly",
    meals: "Dinner",
    amount: 1000,
    startDate: "2026-12-08",
    endDate: "2026-12-15",
    nextBilling: "2026-12-15",
    status: "Expired",
    paymentStatus: "Paid",
  },
  {
    id: "SUB006",
    customer: "Pooja Verma",
    phone: "+91 9876543215",
    kitchen: "Spice Junction",
    plan: "Monthly",
    meals: "Lunch + Dinner",
    amount: 5000,
    startDate: "2026-12-05",
    endDate: "2027-01-04",
    nextBilling: "2027-01-04",
    status: "Cancelled",
    paymentStatus: "Paid",
  },
  {
    id: "SUB007",
    customer: "Ankit Patel",
    phone: "+91 9876543216",
    kitchen: "Homely Kitchen",
    plan: "Monthly",
    meals: "Lunch",
    amount: 2600,
    startDate: "2026-12-12",
    endDate: "2027-01-11",
    nextBilling: "2027-01-11",
    status: "Active",
    paymentStatus: "Pending",
  },
  {
    id: "SUB008",
    customer: "Riya Sharma",
    phone: "+91 9876543217",
    kitchen: "Healthy Tiffins",
    plan: "Weekly",
    meals: "Lunch + Dinner",
    amount: 1500,
    startDate: "2026-12-13",
    endDate: "2026-12-20",
    nextBilling: "2026-12-20",
    status: "Active",
    paymentStatus: "Paid",
  },
];

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Paused: "bg-yellow-100 text-yellow-700",
  Expired: "bg-gray-100 text-gray-600",
  Cancelled: "bg-red-100 text-red-700",
};

const formatDate = (date) =>
  new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function SubscriptionManagement() {
  const navigate = useNavigate();

  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [planFilter, setPlanFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  const itemsPerPage = 6;

  const stats = {
    total: subscriptions.length,
    active: subscriptions.filter((s) => s.status === "Active").length,
    paused: subscriptions.filter((s) => s.status === "Paused").length,
    cancelled: subscriptions.filter((s) => s.status === "Cancelled").length,
    revenue: subscriptions
      .filter((s) => s.status === "Active" && s.paymentStatus === "Paid")
      .reduce((sum, s) => sum + s.amount, 0),
  };

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((subscription) => {
      const query = search.toLowerCase();

      const matchesSearch =
        subscription.id.toLowerCase().includes(query) ||
        subscription.customer.toLowerCase().includes(query) ||
        subscription.kitchen.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || subscription.status === statusFilter;

      const matchesPlan =
        planFilter === "All" || subscription.plan === planFilter;

      return matchesSearch && matchesStatus && matchesPlan;
    });
  }, [subscriptions, search, statusFilter, planFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSubscriptions.length / itemsPerPage)
  );

  const paginatedSubscriptions = filteredSubscriptions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const updateStatus = (id, newStatus) => {
    setSubscriptions((previous) =>
      previous.map((subscription) =>
        subscription.id === id
          ? { ...subscription, status: newStatus }
          : subscription
      )
    );

    setSelectedSubscription((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const confirmCancel = () => {
    if (!cancelTarget) return;

    updateStatus(cancelTarget.id, "Cancelled");
    setCancelTarget(null);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPlanFilter("All");
    setCurrentPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Subscription ID",
      "Customer",
      "Kitchen",
      "Plan",
      "Meals",
      "Amount",
      "Start Date",
      "End Date",
      "Status",
      "Payment Status",
    ];

    const rows = filteredSubscriptions.map((s) => [
      s.id,
      s.customer,
      s.kitchen,
      s.plan,
      s.meals,
      s.amount,
      s.startDate,
      s.endDate,
      s.status,
      s.paymentStatus,
    ]);

    const csv = [headers, ...rows]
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
    link.download = "tiffinbox-subscriptions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Subscription Management
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage customer meal plans and recurring subscriptions.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Subscriptions"
            value={stats.total}
            icon={<RefreshCw size={22} />}
            color="bg-blue-100 text-blue-600"
          />
          <StatCard
            title="Active Subscriptions"
            value={stats.active}
            icon={<CheckCircle size={22} />}
            color="bg-green-100 text-green-600"
          />
          <StatCard
            title="Paused Subscriptions"
            value={stats.paused}
            icon={<PauseCircle size={22} />}
            color="bg-yellow-100 text-yellow-600"
          />
          <StatCard
            title="Cancelled Subscriptions"
            value={stats.cancelled}
            icon={<XCircle size={22} />}
            color="bg-red-100 text-red-600"
          />
        </div>

        {/* Revenue Card */}
        <div className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 p-6 text-white shadow-sm">
          <p className="text-sm text-green-50">
            Active Paid Subscription Revenue
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            ₹{stats.revenue.toLocaleString("en-IN")}
          </h2>
          <p className="mt-2 text-xs text-green-50">
            Sum of listed amounts for active subscriptions marked as paid.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
            <Search size={18} />
            Search & Filters
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search ID, customer or kitchen..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Subscription Statuses</option>
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Expired">Expired</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={planFilter}
              onChange={(e) => {
                setPlanFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Plan Types</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-600"
          >
            <RotateCcw size={14} />
            Reset filters
          </button>
        </div>

        {/* Subscription Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              All Subscriptions
            </h2>
            <span className="text-sm text-gray-500">
              {filteredSubscriptions.length} records found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Subscription ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Kitchen</th>
                  <th className="px-5 py-4">Plan</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Next Billing</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedSubscriptions.length > 0 ? (
                  paginatedSubscriptions.map((subscription) => (
                    <tr key={subscription.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-green-700">
                        {subscription.id}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {subscription.customer}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {subscription.phone}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {subscription.kitchen}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {subscription.plan}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {subscription.meals}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        ₹{subscription.amount.toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(subscription.nextBilling)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            subscription.paymentStatus === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {subscription.paymentStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                            statusStyles[subscription.status]
                          }`}
                        >
                          {subscription.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            title="View details"
                            onClick={() =>
                              setSelectedSubscription(subscription)
                            }
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                          >
                            <Eye size={18} />
                          </button>

                          {subscription.status === "Active" && (
                            <button
                              title="Pause subscription"
                              onClick={() =>
                                updateStatus(subscription.id, "Paused")
                              }
                              className="rounded-lg p-2 text-yellow-600 hover:bg-yellow-50"
                            >
                              <PauseCircle size={18} />
                            </button>
                          )}

                          {subscription.status === "Paused" && (
                            <button
                              title="Resume subscription"
                              onClick={() =>
                                updateStatus(subscription.id, "Active")
                              }
                              className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                            >
                              <RefreshCw size={18} />
                            </button>
                          )}

                          {["Active", "Paused"].includes(subscription.status) && (
                            <button
                              title="Cancel subscription"
                              onClick={() => setCancelTarget(subscription)}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                            >
                              <XCircle size={18} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No subscriptions found.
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
              {filteredSubscriptions.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}{" "}
              to{" "}
              {Math.min(
                currentPage * itemsPerPage,
                filteredSubscriptions.length
              )}{" "}
              of {filteredSubscriptions.length} subscriptions
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <span className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white">
                {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Details Modal */}
      {selectedSubscription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Subscription Details
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedSubscription.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedSubscription(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <DetailRow label="Customer" value={selectedSubscription.customer} />
              <DetailRow label="Phone" value={selectedSubscription.phone} />
              <DetailRow label="Kitchen" value={selectedSubscription.kitchen} />
              <DetailRow label="Plan" value={selectedSubscription.plan} />
              <DetailRow label="Meals" value={selectedSubscription.meals} />
              <DetailRow
                label="Amount"
                value={`₹${selectedSubscription.amount.toLocaleString("en-IN")}`}
              />
              <DetailRow
                label="Start Date"
                value={formatDate(selectedSubscription.startDate)}
              />
              <DetailRow
                label="End Date"
                value={formatDate(selectedSubscription.endDate)}
              />
              <DetailRow
                label="Next Billing"
                value={formatDate(selectedSubscription.nextBilling)}
              />
              <DetailRow
                label="Payment Status"
                value={selectedSubscription.paymentStatus}
              />

              <div className="flex items-center justify-between border-t pt-4">
                <span className="text-sm text-gray-500">Current Status</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyles[selectedSubscription.status]
                  }`}
                >
                  {selectedSubscription.status}
                </span>
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
                {selectedSubscription.status === "Active" && (
                  <button
                    onClick={() =>
                      updateStatus(selectedSubscription.id, "Paused")
                    }
                    className="rounded-lg bg-yellow-50 px-4 py-2 text-sm font-medium text-yellow-700 hover:bg-yellow-100"
                  >
                    Pause
                  </button>
                )}

                {selectedSubscription.status === "Paused" && (
                  <button
                    onClick={() =>
                      updateStatus(selectedSubscription.id, "Active")
                    }
                    className="rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100"
                  >
                    Resume
                  </button>
                )}

                <button
                  onClick={() => setSelectedSubscription(null)}
                  className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation */}
      {cancelTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <XCircle size={24} />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Cancel Subscription?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to cancel subscription{" "}
              <strong>{cancelTarget.id}</strong> for{" "}
              <strong>{cancelTarget.customer}</strong>?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setCancelTarget(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Keep Subscription
              </button>

              <button
                onClick={confirmCancel}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row sm:items-center">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}
