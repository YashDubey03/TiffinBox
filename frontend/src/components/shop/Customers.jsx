
import { useEffect, useState } from "react";

import {
  Search,
  Eye,
  Users,
  UserPlus,
  ShoppingBag,
  IndianRupee,
  X,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Package,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

// ==========================================
// HELPERS
// ==========================================

const formatCurrency = (amount = 0) => {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
};

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Customers() {
  // ----------------------------------------
  // SHOP ID
  // ----------------------------------------

  const shopId = localStorage.getItem("shopId");

  // ----------------------------------------
  // STATES
  // ----------------------------------------

  const [customers, setCustomers] = useState([]);

  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeCustomers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [recentOrders, setRecentOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  const [detailsLoading, setDetailsLoading] = useState(false);

  const [error, setError] = useState("");

  const [detailsError, setDetailsError] = useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    totalCustomers: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 20,
  });

  // ========================================
  // 1. FETCH CUSTOMERS
  // ========================================

  useEffect(() => {
    if (!shopId) {
      setError("Shop ID not found. Please select your shop again.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    const fetchCustomers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get(
          `/shop/${shopId}/customers`,
          {
            params: {
              search: search.trim(),
              status: statusFilter,
              page,
              limit: 20,
            },
          }
        );

        if (cancelled) return;

        const data = response.data;

        if (data.success) {
          setCustomers(data.customers || []);

          setStats({
            totalCustomers: data.stats?.totalCustomers || 0,
            activeCustomers: data.stats?.activeCustomers || 0,
            totalOrders: data.stats?.totalOrders || 0,
            totalRevenue: data.stats?.totalRevenue || 0,
          });

          setPagination(
            data.pagination || {
              totalCustomers: 0,
              currentPage: 1,
              totalPages: 1,
              limit: 20,
            }
          );
        } else {
          setError(data.message || "Unable to fetch customers.");
        }
      } catch (err) {
        if (cancelled) return;

        console.error("Fetch Customers Error:", err);

        setError(
          err.response?.data?.message ||
          "Failed to load customers. Please try again."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    // Debounce search requests
    const timer = setTimeout(fetchCustomers, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [shopId, search, statusFilter, page]);

  // ========================================
  // 2. FETCH SINGLE CUSTOMER
  // ========================================

  const handleViewCustomer = async (customerId) => {
    try {
      setDetailsLoading(true);
      setDetailsError("");

      setSelectedCustomer(null);
      setRecentOrders([]);

      const response = await axiosInstance.get(
        `/shop/${shopId}/customers/${customerId}`
      );

      if (response.data.success) {
        setSelectedCustomer(response.data.customer);

        setRecentOrders(response.data.recentOrders || []);
      } else {
        setDetailsError(
          response.data.message || "Unable to fetch customer details."
        );
      }
    } catch (err) {
      console.error("Customer Details Error:", err);

      setDetailsError(
        err.response?.data?.message ||
        "Failed to fetch customer details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // ========================================
  // 3. CLOSE CUSTOMER MODAL
  // ========================================

  const closeCustomerModal = () => {
    setSelectedCustomer(null);
    setRecentOrders([]);
    setDetailsError("");
  };

  // ========================================
  // 4. SEARCH AND FILTER
  // ========================================

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  // ========================================
  // 5. STATISTICS
  // ========================================

  const statCards = [
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: <Users size={22} />,
      color: "blue",
    },
    {
      title: "Active Customers",
      value: stats.activeCustomers,
      icon: <UserPlus size={22} />,
      color: "green",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: <ShoppingBag size={22} />,
      color: "purple",
    },
    {
      title: "Total Customer Spending",
      value: formatCurrency(stats.totalRevenue),
      icon: <IndianRupee size={22} />,
      color: "orange",
    },
  ];

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="space-y-6">

      {/* ==================================
          HEADER
      ================================== */}

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Customers
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View your customers and their ordering activity.
        </p>
      </div>

      {/* ==================================
          STATISTICS
      ================================== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {statCards.map((card) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
          />
        ))}

      </div>

      {/* ==================================
          SEARCH AND FILTER
      ================================== */}

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 sm:flex-row">

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by customer name, phone or email..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500"
            />

          </div>

          <select
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
          >
            <option value="All">All Customers</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

      </div>

      {/* ==================================
          CUSTOMER TABLE
      ================================== */}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-5">

          <h2 className="font-semibold text-gray-900">
            Customer List
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Showing {customers.length} of {pagination.totalCustomers} customers
          </p>

        </div>

        {/* ERROR */}

        {error && (
          <div className="m-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px] text-left">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">

              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Orders</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {/* LOADING */}

              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-16 text-center">

                    <LoaderCircle
                      className="mx-auto animate-spin text-green-600"
                      size={30}
                    />

                    <p className="mt-3 text-sm text-gray-500">
                      Loading customers...
                    </p>

                  </td>
                </tr>
              ) : customers.length > 0 ? (

                customers.map((customer) => (

                  <tr
                    key={customer._id}
                    className="hover:bg-gray-50"
                  >

                    {/* CUSTOMER */}

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-50 font-bold text-green-700">

                          {customer.profileImage ? (
                            <img
                              src={customer.profileImage}
                              alt={customer.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            customer.name?.charAt(0)?.toUpperCase() || "C"
                          )}

                        </div>

                        <span className="font-semibold text-gray-800">
                          {customer.name}
                        </span>

                      </div>

                    </td>

                    {/* CONTACT */}

                    <td className="px-6 py-4">

                      <p className="text-sm text-gray-700">
                        {customer.phone}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {customer.email || "No email"}
                      </p>

                    </td>

                    {/* ORDERS */}

                    <td className="px-6 py-4 text-sm font-medium text-gray-700">
                      {customer.orders}
                    </td>

                    {/* SPENT */}

                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {formatCurrency(customer.spent)}
                    </td>

                    {/* JOINED */}

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(customer.joined)}
                    </td>

                    {/* STATUS */}

                    <td className="px-6 py-4">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          customer.status === "Active"
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {customer.status}
                      </span>

                    </td>

                    {/* ACTION */}

                    <td className="px-6 py-4 text-right">

                      <button
                        onClick={() => handleViewCustomer(customer._id)}
                        title="View customer"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    No customers found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ==================================
            PAGINATION
        ================================== */}

        {!loading && pagination.totalPages > 0 && (

          <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">

            <p className="text-sm text-gray-500">
              Page {pagination.currentPage} of {Math.max(1, pagination.totalPages)}
            </p>

            <div className="flex items-center gap-2">

              <button
                disabled={page <= 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>

            </div>

          </div>

        )}

      </div>

      {/* ==================================
          CUSTOMER DETAILS MODAL
      ================================== */}

      {(selectedCustomer || detailsLoading || detailsError) && (

        <div
          onClick={closeCustomerModal}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="my-6 w-full max-w-lg rounded-2xl bg-white shadow-xl"
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-100 p-5">

              <h2 className="text-lg font-bold text-gray-900">
                Customer Details
              </h2>

              <button
                onClick={closeCustomerModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* LOADING */}

            {detailsLoading && (

              <div className="py-16 text-center">

                <LoaderCircle
                  size={32}
                  className="mx-auto animate-spin text-green-600"
                />

                <p className="mt-3 text-sm text-gray-500">
                  Loading customer details...
                </p>

              </div>

            )}

            {/* ERROR */}

            {!detailsLoading && detailsError && (

              <div className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                {detailsError}
              </div>

            )}

            {/* CUSTOMER INFORMATION */}

            {!detailsLoading && selectedCustomer && (

              <div className="space-y-5 p-5">

                {/* PROFILE */}

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-50 text-xl font-bold text-green-700">

                    {selectedCustomer.profileImage ? (
                      <img
                        src={selectedCustomer.profileImage}
                        alt={selectedCustomer.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      selectedCustomer.name?.charAt(0)?.toUpperCase() || "C"
                    )}

                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      {selectedCustomer.name}
                    </h3>

                    <span
                      className={`text-xs font-medium ${
                        selectedCustomer.status === "Active"
                          ? "text-green-600"
                          : "text-gray-500"
                      }`}
                    >
                      {selectedCustomer.status} Customer
                    </span>

                  </div>

                </div>

                {/* DETAILS */}

                <div className="space-y-4">

                  <Detail
                    icon={<Phone size={17} />}
                    label="Phone"
                    value={selectedCustomer.phone}
                  />

                  <Detail
                    icon={<Mail size={17} />}
                    label="Email"
                    value={selectedCustomer.email || "Not available"}
                  />

                  <Detail
                    icon={<MapPin size={17} />}
                    label="Address"
                    value={selectedCustomer.address || "Not available"}
                  />

                  <Detail
                    icon={<CalendarDays size={17} />}
                    label="Joined"
                    value={formatDate(selectedCustomer.joined)}
                  />

                </div>

                {/* STATISTICS */}

                <div className="grid grid-cols-2 gap-3">

                  <div className="rounded-xl bg-gray-50 p-4">

                    <p className="text-xs text-gray-500">
                      Total Orders
                    </p>

                    <p className="mt-2 text-xl font-bold text-gray-900">
                      {selectedCustomer.orders}
                    </p>

                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">

                    <p className="text-xs text-gray-500">
                      Total Spent
                    </p>

                    <p className="mt-2 text-xl font-bold text-gray-900">
                      {formatCurrency(selectedCustomer.spent)}
                    </p>

                  </div>

                </div>

                {/* RECENT ORDERS */}

                <div className="border-t border-gray-100 pt-4">

                  <h3 className="mb-3 font-semibold text-gray-900">
                    Recent Orders
                  </h3>

                  {recentOrders.length > 0 ? (

                    <div className="max-h-64 space-y-3 overflow-y-auto">

                      {recentOrders.map((order) => (

                        <div
                          key={order._id}
                          className="rounded-xl border border-gray-100 p-3"
                        >

                          <div className="flex items-center justify-between gap-2">

                            <div className="flex items-center gap-2">

                              <Package
                                size={17}
                                className="text-gray-500"
                              />

                              <span className="text-sm font-semibold text-gray-800">
                                {order.orderNumber}
                              </span>

                            </div>

                            <span className="text-sm font-bold text-gray-900">
                              {formatCurrency(order.totalAmount)}
                            </span>

                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">

                            <span className="text-xs text-gray-500">
                              {formatDate(order.createdAt)}
                            </span>

                            <span
                              className={`rounded-full px-2 py-1 text-xs font-medium ${
                                order.status === "Completed"
                                  ? "bg-green-50 text-green-700"
                                  : order.status === "Rejected"
                                  ? "bg-red-50 text-red-600"
                                  : "bg-orange-50 text-orange-600"
                              }`}
                            >
                              {order.status}
                            </span>

                          </div>

                        </div>

                      ))}

                    </div>

                  ) : (

                    <p className="text-sm text-gray-500">
                      No recent orders available.
                    </p>

                  )}

                </div>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

// ==========================================
// STAT CARD
// ==========================================

function StatCard({ title, value, icon, color }) {

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (

    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h2>

        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>

      </div>

    </div>

  );
}

// ==========================================
// CUSTOMER DETAIL ROW
// ==========================================

function Detail({ icon, label, value }) {

  return (

    <div className="flex items-start gap-3">

      <div className="rounded-lg bg-gray-50 p-2 text-gray-500">
        {icon}
      </div>

      <div className="min-w-0">

        <p className="text-xs text-gray-500">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-medium text-gray-800">
          {value}
        </p>

      </div>

    </div>

  );

}