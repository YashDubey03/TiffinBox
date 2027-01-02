
import { useEffect, useMemo, useState, useCallback } from "react";

import {
  Search,
  Eye,
  Check,
  X,
  Clock,
  Package,
  ShoppingBag,
  ChefHat,
  CheckCircle2,
  Phone,
  MapPin,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  IndianRupee,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

// ==========================================
// STATUS FILTERS
// ==========================================

const statuses = [
  "All",
  "Pending",
  "Preparing",
  "Ready",
  "Completed",
  "Rejected",
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Orders() {
  // ========================================
  // STATES
  // ========================================

  const [orders, setOrders] = useState([]);

  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    preparingOrders: 0,
    completedOrders: 0,
  });

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedOrder, setSelectedOrder] = useState(null);

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [updatingOrder, setUpdatingOrder] = useState(null);

  const [error, setError] = useState("");

  const [actionError, setActionError] = useState("");

  // ========================================
  // GET SHOP ID
  // ========================================

  const shopId = localStorage.getItem("shopId");

  // ========================================
  // FORMAT DATE
  // ========================================

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ========================================
  // FORMAT TIME
  // ========================================

  const formatTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // ========================================
  // TRANSFORM BACKEND ORDER
  // ========================================

  const formatOrder = (order) => {
    const createdAt = order.createdAt;

    const payment =
      order.paymentMethod === "COD"
        ? "Cash on Delivery"
        : order.paymentStatus === "Paid"
          ? "Paid Online"
          : order.paymentStatus === "Failed"
            ? "Online Payment Failed"
            : "Online Payment Pending";

    return {
      _id: order._id,

      id: order.orderNumber,

      customer: order.customerName,

      phone: order.customerPhone,

      date: formatDate(createdAt),

      time: formatTime(createdAt),

      items: (order.items || []).map((item) => ({
        foodItemId: item.foodItemId,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),

      total: order.totalAmount,

      subtotal: order.subtotal,

      deliveryCharge: order.deliveryCharge || 0,

      payment,

      paymentMethod: order.paymentMethod,

      paymentStatus: order.paymentStatus,

      status: order.status,

      address: order.deliveryAddress,

      rejectionReason: order.rejectionReason || "",

      orderType: order.orderType,

      createdAt: order.createdAt,
    };
  };

  // ========================================
  // 1. FETCH ALL ORDERS
  // ========================================

  const fetchOrders = useCallback(async (showLoader = true) => {
    try {
      if (!shopId) {
        setError("Shop ID not found. Please select your shop again.");
        setLoading(false);
        return;
      }

      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      console.log("Fetching Orders for Shop:", shopId);

      const response = await axiosInstance.get(
        `/shop/${shopId}/orders`,
        {
          params: {
            limit: 100,
          },
        }
      );

      console.log("Orders API Response:", response.data);

      if (response.data.success) {
        const fetchedOrders = response.data.orders || [];

        setOrders(fetchedOrders.map(formatOrder));
      } else {
        setError(response.data.message || "Failed to fetch orders.");
      }
    } catch (err) {
      console.error("Fetch Orders Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load orders. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [shopId]);

  // ========================================
  // 2. FETCH ORDER STATISTICS
  // ========================================

  const fetchOrderStats = useCallback(async () => {
    try {
      if (!shopId) return;

      console.log("Fetching Order Statistics...");

      const response = await axiosInstance.get(
        `/shop/${shopId}/orders/stats`
      );

      console.log("Order Stats Response:", response.data);

      if (response.data.success) {
        setStats({
          totalOrders: response.data.stats.totalOrders || 0,

          pendingOrders: response.data.stats.pendingOrders || 0,

          preparingOrders: response.data.stats.preparingOrders || 0,

          completedOrders: response.data.stats.completedOrders || 0,
        });
      }
    } catch (err) {
      console.error("Fetch Order Stats Error:", err);
    }
  }, [shopId]);

  // ========================================
  // 3. INITIAL API CALL
  // ========================================

  useEffect(() => {
    fetchOrders();
    fetchOrderStats();
  }, [fetchOrders, fetchOrderStats]);

  // ========================================
  // 4. REFRESH DATA
  // ========================================

  const handleRefresh = async () => {
    await Promise.all([
      fetchOrders(false),
      fetchOrderStats(),
    ]);
  };

  // ========================================
  // 5. SEARCH AND STATUS FILTER
  // ========================================

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        order.id?.toLowerCase().includes(query) ||
        order.customer?.toLowerCase().includes(query) ||
        order.phone?.includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  // ========================================
  // 6. NEXT STATUS
  // ========================================

  const getNextStatus = (status) => {
    const next = {
      Pending: "Preparing",
      Preparing: "Ready",
      Ready: "Completed",
    };

    return next[status];
  };

  // ========================================
  // 7. STATUS STYLING
  // ========================================

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-50 text-yellow-700",

      Preparing: "bg-blue-50 text-blue-700",

      Ready: "bg-purple-50 text-purple-700",

      Completed: "bg-green-50 text-green-700",

      Rejected: "bg-red-50 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  // ========================================
  // 8. UPDATE ORDER STATUS
  // ========================================

  const updateStatus = async (orderId, status) => {
    try {
      if (!shopId) {
        setActionError("Shop ID not found.");
        return;
      }

      setUpdatingOrder(orderId);

      setActionError("");

      console.log("Updating Order:", orderId);

      console.log("New Order Status:", status);

      const response = await axiosInstance.patch(
        `/shop/${shopId}/orders/${orderId}/status`,
        {
          status,
        }
      );

      console.log("Update Status Response:", response.data);

      if (response.data.success) {
        const updatedOrder = formatOrder(response.data.order);

        // Update table
        setOrders((previous) =>
          previous.map((order) =>
            order._id === orderId
              ? updatedOrder
              : order
          )
        );

        // Update modal
        setSelectedOrder((previous) =>
          previous?._id === orderId
            ? updatedOrder
            : previous
        );

        // Refresh statistics
        await fetchOrderStats();
      }
    } catch (err) {
      console.error("Update Order Status Error:", err);

      setActionError(
        err.response?.data?.message ||
        "Failed to update order status."
      );
    } finally {
      setUpdatingOrder(null);
    }
  };

  // ========================================
  // 9. REJECT ORDER
  // ========================================

  const rejectOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to reject this order?"
    );

    if (!confirmed) return;

    await updateStatus(orderId, "Rejected");
  };

  // ========================================
  // 10. TOTAL ITEMS
  // ========================================

  const getTotalItems = (items) => {
    return (items || []).reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  // ========================================
  // LOADING SCREEN
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <LoaderCircle
            size={35}
            className="mx-auto animate-spin text-green-600"
          />

          <p className="mt-3 text-sm text-gray-500">
            Loading orders...
          </p>
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR SCREEN
  // ========================================

  if (error && orders.length === 0) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-10 text-center">

        <AlertCircle
          size={40}
          className="mx-auto text-red-500"
        />

        <h2 className="mt-3 font-semibold text-gray-800">
          Unable to Load Orders
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error}
        </p>

        <button
          onClick={() => {
            fetchOrders();
            fetchOrderStats();
          }}
          className="mt-5 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
        >
          Try Again
        </button>

      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Orders Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View incoming orders and manage their preparation status.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />

          Refresh Orders
        </button>

      </div>

      {/* ACTION ERROR */}

      {actionError && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={18} />
          {actionError}
        </div>
      )}

      {/* STATS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={<ShoppingBag size={22} />}
          color="blue"
        />

        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          icon={<Clock size={22} />}
          color="orange"
        />

        <StatCard
          title="Preparing"
          value={stats.preparingOrders}
          icon={<ChefHat size={22} />}
          color="purple"
        />

        <StatCard
          title="Completed"
          value={stats.completedOrders}
          icon={<CheckCircle2 size={22} />}
          color="green"
        />

      </div>

      {/* SEARCH AND FILTER */}

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 sm:flex-row">

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search order ID or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
                {status === "All" ? "All Orders" : status}
              </option>
            ))}

          </select>

        </div>

      </div>

      {/* ORDERS TABLE */}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-5">

          <h2 className="font-semibold text-gray-900">
            All Orders
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px] text-left">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">

              <tr>
                <th className="px-6 py-4">Order ID</th>

                <th className="px-6 py-4">Customer</th>

                <th className="px-6 py-4">Date & Time</th>

                <th className="px-6 py-4">Items</th>

                <th className="px-6 py-4">Total</th>

                <th className="px-6 py-4">Payment</th>

                <th className="px-6 py-4">Status</th>

                <th className="px-6 py-4 text-right">Action</th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredOrders.map((order) => (

                <tr
                  key={order._id}
                  className="hover:bg-gray-50"
                >

                  {/* ORDER ID */}

                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {order.id}
                  </td>

                  {/* CUSTOMER */}

                  <td className="px-6 py-4">

                    <p className="font-medium text-gray-800">
                      {order.customer}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {order.phone}
                    </p>

                  </td>

                  {/* DATE */}

                  <td className="px-6 py-4">

                    <p className="text-sm text-gray-700">
                      {order.date}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {order.time}
                    </p>

                  </td>

                  {/* ITEMS */}

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {getTotalItems(order.items)} items
                  </td>

                  {/* TOTAL */}

                  <td className="px-6 py-4 font-semibold text-gray-800">
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </td>

                  {/* PAYMENT */}

                  <td className="px-6 py-4 text-xs text-gray-600">
                    {order.payment}
                  </td>

                  {/* STATUS */}

                  <td className="px-6 py-4">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                  </td>

                  {/* ACTIONS */}

                  <td className="px-6 py-4">

                    <div className="flex justify-end gap-2">

                      {/* VIEW */}

                      <button
                        onClick={() => {
                          setActionError("");
                          setSelectedOrder(order);
                        }}
                        title="View order"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      {/* NEXT STATUS */}

                      {getNextStatus(order.status) && (

                        <button
                          onClick={() =>
                            updateStatus(
                              order._id,
                              getNextStatus(order.status)
                            )
                          }
                          disabled={updatingOrder === order._id}
                          title={`Mark as ${getNextStatus(order.status)}`}
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50 disabled:opacity-50"
                        >

                          {updatingOrder === order._id ? (
                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                            />
                          ) : (
                            <Check size={17} />
                          )}

                        </button>

                      )}

                      {/* REJECT */}

                      {order.status === "Pending" && (

                        <button
                          onClick={() => rejectOrder(order._id)}
                          disabled={updatingOrder === order._id}
                          title="Reject order"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                        >
                          <X size={17} />
                        </button>

                      )}

                    </div>

                  </td>

                </tr>

              ))}

              {/* EMPTY STATE */}

              {filteredOrders.length === 0 && (

                <tr>

                  <td
                    colSpan="8"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >

                    <ShoppingBag
                      size={35}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    No orders found.

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ==================================
          ORDER DETAILS MODAL
      ================================== */}

      {selectedOrder && (

        <div
          onClick={() => setSelectedOrder(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl"
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-100 p-5">

              <div>

                <h2 className="text-lg font-bold text-gray-900">
                  Order Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedOrder.id}
                </p>

              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* MODAL CONTENT */}

            <div className="space-y-5 p-5">

              {/* CUSTOMER DETAILS */}

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm font-semibold text-gray-800">
                    {selectedOrder.customer}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {selectedOrder.date} · {selectedOrder.time}
                  </p>

                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    selectedOrder.status
                  )}`}
                >
                  {selectedOrder.status}
                </span>

              </div>

              {/* ORDER ITEMS */}

              <div className="rounded-xl bg-gray-50 p-4">

                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <Package size={17} />

                  Ordered Items

                </div>

                <div className="space-y-3">

                  {selectedOrder.items.map((item, index) => (

                    <div
                      key={item.foodItemId || index}
                      className="flex justify-between gap-3 text-sm"
                    >

                      <span className="text-gray-600">
                        {item.name} × {item.quantity}
                      </span>

                      <span className="font-medium text-gray-800">
                        ₹{(
                          item.price * item.quantity
                        ).toLocaleString("en-IN")}
                      </span>

                    </div>

                  ))}

                </div>

                <div className="mt-4 space-y-2 border-t border-gray-200 pt-3 text-sm">

                  <div className="flex justify-between text-gray-600">

                    <span>Subtotal</span>

                    <span>
                      ₹{Number(
                        selectedOrder.subtotal ?? selectedOrder.total
                      ).toLocaleString("en-IN")}
                    </span>

                  </div>

                  <div className="flex justify-between text-gray-600">

                    <span>Delivery Charge</span>

                    <span>
                      ₹{Number(
                        selectedOrder.deliveryCharge || 0
                      ).toLocaleString("en-IN")}
                    </span>

                  </div>

                  <div className="flex justify-between border-t border-gray-200 pt-3 font-bold text-gray-900">

                    <span>Total Amount</span>

                    <span>
                      ₹{Number(
                        selectedOrder.total
                      ).toLocaleString("en-IN")}
                    </span>

                  </div>

                </div>

              </div>

              {/* CUSTOMER CONTACT */}

              <div className="space-y-3">

                <div className="flex items-center gap-3 text-sm text-gray-600">

                  <Phone size={17} />

                  {selectedOrder.phone}

                </div>

                <div className="flex items-start gap-3 text-sm text-gray-600">

                  <MapPin size={17} className="mt-0.5 shrink-0" />

                  <div>

                    <span className="font-semibold text-gray-800">
                      Delivery Address:
                    </span>

                    <p className="mt-1">
                      {selectedOrder.address}
                    </p>

                  </div>

                </div>

                <div className="text-sm text-gray-600">

                  <span className="font-semibold text-gray-800">
                    Payment:
                  </span>{" "}

                  {selectedOrder.payment}

                </div>

                <div className="text-sm text-gray-600">

                  <span className="font-semibold text-gray-800">
                    Order Type:
                  </span>{" "}

                  {selectedOrder.orderType || "One-time"}

                </div>

                {selectedOrder.rejectionReason && (

                  <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">

                    <p className="font-semibold">
                      Rejection Reason
                    </p>

                    <p className="mt-1">
                      {selectedOrder.rejectionReason}
                    </p>

                  </div>

                )}

              </div>

              {/* MODAL ERROR */}

              {actionError && (

                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {actionError}
                </div>

              )}

              {/* UPDATE STATUS */}

              {getNextStatus(selectedOrder.status) && (

                <button
                  onClick={() =>
                    updateStatus(
                      selectedOrder._id,
                      getNextStatus(selectedOrder.status)
                    )
                  }
                  disabled={updatingOrder === selectedOrder._id}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                >

                  {updatingOrder === selectedOrder._id ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Check size={17} />
                      Mark as {getNextStatus(selectedOrder.status)}
                    </>
                  )}

                </button>

              )}

              {/* REJECT ORDER */}

              {selectedOrder.status === "Pending" && (

                <button
                  onClick={() => rejectOrder(selectedOrder._id)}
                  disabled={updatingOrder === selectedOrder._id}
                  className="w-full rounded-xl border border-red-200 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  Reject Order
                </button>

              )}

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

// ==========================================
// STATISTICS CARD COMPONENT
// ==========================================

function StatCard({ title, value, icon, color }) {

  const colors = {
    blue: "bg-blue-50 text-blue-600",

    orange: "bg-orange-50 text-orange-600",

    purple: "bg-purple-50 text-purple-600",

    green: "bg-green-50 text-green-600",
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
