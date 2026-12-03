
import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Pause,
  Play,
  X,
  CalendarDays,
  IndianRupee,
  Users,
  CheckCircle2,
  Clock,
  RefreshCw,
} from "lucide-react";

const initialSubscriptions = [
  {
    id: "SUB-1001",
    customer: "Rahul Sharma",
    phone: "9876543210",
    plan: "Monthly Full Meal",
    frequency: "Lunch + Dinner",
    startDate: "01 Dec 2026",
    endDate: "30 Dec 2026",
    amount: 3200,
    payment: "Paid",
    status: "Active",
  },
  {
    id: "SUB-1002",
    customer: "Priya Verma",
    phone: "9876543211",
    plan: "Weekly Meal Plan",
    frequency: "Lunch",
    startDate: "01 Dec 2026",
    endDate: "07 Dec 2026",
    amount: 750,
    payment: "Paid",
    status: "Active",
  },
  {
    id: "SUB-1003",
    customer: "Aman Gupta",
    phone: "9876543212",
    plan: "Monthly Full Meal",
    frequency: "Lunch + Dinner",
    startDate: "01 Nov 2026",
    endDate: "30 Nov 2026",
    amount: 3200,
    payment: "Paid",
    status: "Expired",
  },
  {
    id: "SUB-1004",
    customer: "Neha Jain",
    phone: "9876543213",
    plan: "Daily Lunch",
    frequency: "Lunch",
    startDate: "02 Dec 2026",
    endDate: "02 Dec 2026",
    amount: 120,
    payment: "Pending",
    status: "Paused",
  },
  {
    id: "SUB-1005",
    customer: "Karan Patel",
    phone: "9876543214",
    plan: "Weekly Meal Plan",
    frequency: "Dinner",
    startDate: "25 Nov 2026",
    endDate: "01 Dec 2026",
    amount: 750,
    payment: "Paid",
    status: "Cancelled",
  },
];

const statuses = ["All", "Active", "Paused", "Expired", "Cancelled"];

export default function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedSubscription, setSelectedSubscription] = useState(null);

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((subscription) => {
      const query = search.toLowerCase();

      const matchesSearch =
        subscription.id.toLowerCase().includes(query) ||
        subscription.customer.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || subscription.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [subscriptions, search, statusFilter]);

  const activeCount = subscriptions.filter(
    (item) => item.status === "Active"
  ).length;

  const pausedCount = subscriptions.filter(
    (item) => item.status === "Paused"
  ).length;

  const expiredCount = subscriptions.filter(
    (item) => item.status === "Expired"
  ).length;

  const updateStatus = (id, status) => {
    setSubscriptions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    setSelectedSubscription((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const getStatusStyle = (status) => {
    const styles = {
      Active: "bg-green-50 text-green-700",
      Paused: "bg-yellow-50 text-yellow-700",
      Expired: "bg-gray-100 text-gray-600",
      Cancelled: "bg-red-50 text-red-600",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Subscriptions
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage recurring tiffin and meal subscriptions.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Subscriptions"
          value={subscriptions.length}
          icon={<RefreshCw size={22} />}
          color="blue"
        />
        <StatCard
          title="Active Subscriptions"
          value={activeCount}
          icon={<CheckCircle2 size={22} />}
          color="green"
        />
        <StatCard
          title="Paused Subscriptions"
          value={pausedCount}
          icon={<Clock size={22} />}
          color="orange"
        />
        <StatCard
          title="Expired Subscriptions"
          value={expiredCount}
          icon={<CalendarDays size={22} />}
          color="purple"
        />
      </div>

      {/* Search and Filter */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subscription ID or customer..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === "All" ? "All Subscriptions" : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Subscription Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">
            All Subscriptions
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredSubscriptions.length} of {subscriptions.length} subscriptions
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Subscription</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredSubscriptions.map((subscription) => (
                <tr key={subscription.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-800">
                      {subscription.id}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {subscription.frequency}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-800">
                      {subscription.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {subscription.phone}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {subscription.plan}
                  </td>

                  <td className="px-6 py-4 text-xs text-gray-600">
                    <p>{subscription.startDate}</p>
                    <p className="mt-1">to {subscription.endDate}</p>
                  </td>

                  <td className="px-6 py-4 font-semibold text-gray-800">
                    ₹{subscription.amount.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-semibold ${
                        subscription.payment === "Paid"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {subscription.payment}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        subscription.status
                      )}`}
                    >
                      {subscription.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedSubscription(subscription)}
                        title="View details"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      {subscription.status === "Active" && (
                        <button
                          onClick={() =>
                            updateStatus(subscription.id, "Paused")
                          }
                          title="Pause subscription"
                          className="rounded-lg p-2 text-orange-600 hover:bg-orange-50"
                        >
                          <Pause size={17} />
                        </button>
                      )}

                      {subscription.status === "Paused" && (
                        <button
                          onClick={() =>
                            updateStatus(subscription.id, "Active")
                          }
                          title="Resume subscription"
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                        >
                          <Play size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSubscriptions.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-sm text-gray-500">
                    No subscriptions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedSubscription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Subscription Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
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
              <Detail label="Customer" value={selectedSubscription.customer} />
              <Detail label="Phone" value={selectedSubscription.phone} />
              <Detail label="Meal Plan" value={selectedSubscription.plan} />
              <Detail label="Meal Frequency" value={selectedSubscription.frequency} />
              <Detail
                label="Subscription Period"
                value={`${selectedSubscription.startDate} - ${selectedSubscription.endDate}`}
              />
              <Detail
                label="Amount"
                value={`₹${selectedSubscription.amount.toLocaleString("en-IN")}`}
              />
              <Detail label="Payment" value={selectedSubscription.payment} />
              <Detail label="Status" value={selectedSubscription.status} />

              {selectedSubscription.status === "Active" && (
                <button
                  onClick={() =>
                    updateStatus(selectedSubscription.id, "Paused")
                  }
                  className="w-full rounded-xl bg-orange-50 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-100"
                >
                  Pause Subscription
                </button>
              )}

              {selectedSubscription.status === "Paused" && (
                <button
                  onClick={() =>
                    updateStatus(selectedSubscription.id, "Active")
                  }
                  className="w-full rounded-xl bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Resume Subscription
                </button>
              )}

              {["Active", "Paused"].includes(selectedSubscription.status) && (
                <button
                  onClick={() => {
                    if (window.confirm("Cancel this subscription?")) {
                      updateStatus(selectedSubscription.id, "Cancelled");
                    }
                  }}
                  className="w-full rounded-xl border border-red-200 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  Cancel Subscription
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">{value}</h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-right text-sm font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
}
