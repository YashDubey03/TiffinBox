
import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Check,
  X,
  Clock,
  Package,
  IndianRupee,
  ShoppingBag,
  ChefHat,
  CheckCircle2,
  XCircle,
  Phone,
} from "lucide-react";

const initialOrders = [
  {
    id: "TB-1001",
    customer: "Rahul Sharma",
    phone: "9876543210",
    date: "03 Dec 2026",
    time: "12:30 PM",
    items: [
      { name: "Paneer Butter Masala", quantity: 1, price: 180 },
      { name: "Dal Tadka", quantity: 1, price: 120 },
    ],
    total: 300,
    payment: "Paid Online",
    status: "Pending",
    address: "Vijay Nagar, Indore",
  },
  {
    id: "TB-1002",
    customer: "Priya Verma",
    phone: "9876543211",
    date: "03 Dec 2026",
    time: "12:45 PM",
    items: [{ name: "Veg Thali", quantity: 2, price: 150 }],
    total: 300,
    payment: "Cash on Delivery",
    status: "Preparing",
    address: "Palasia, Indore",
  },
  {
    id: "TB-1003",
    customer: "Aman Gupta",
    phone: "9876543212",
    date: "03 Dec 2026",
    time: "01:00 PM",
    items: [{ name: "Masala Dosa", quantity: 2, price: 90 }],
    total: 180,
    payment: "Paid Online",
    status: "Ready",
    address: "Bhawarkua, Indore",
  },
  {
    id: "TB-1004",
    customer: "Neha Jain",
    phone: "9876543213",
    date: "02 Dec 2026",
    time: "08:00 PM",
    items: [{ name: "Chicken Thali", quantity: 1, price: 220 }],
    total: 220,
    payment: "Cash on Delivery",
    status: "Completed",
    address: "Rau, Indore",
  },
  {
    id: "TB-1005",
    customer: "Karan Patel",
    phone: "9876543214",
    date: "02 Dec 2026",
    time: "08:30 PM",
    items: [{ name: "Rajma Chawal", quantity: 1, price: 130 }],
    total: 130,
    payment: "Paid Online",
    status: "Rejected",
    address: "Scheme 54, Indore",
  },
];

const statuses = [
  "All",
  "Pending",
  "Preparing",
  "Ready",
  "Completed",
  "Rejected",
];

export default function Orders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const updateStatus = (id, status) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );

    setSelectedOrder((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const preparingCount = orders.filter(
    (order) => order.status === "Preparing"
  ).length;

  const completedCount = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const getNextStatus = (status) => {
    const next = {
      Pending: "Preparing",
      Preparing: "Ready",
      Ready: "Completed",
    };

    return next[status];
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Orders Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View incoming orders and manage their preparation status.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={<ShoppingBag size={22} />}
          color="blue"
        />
        <StatCard
          title="Pending Orders"
          value={pendingCount}
          icon={<Clock size={22} />}
          color="orange"
        />
        <StatCard
          title="Preparing"
          value={preparingCount}
          icon={<ChefHat size={22} />}
          color="purple"
        />
        <StatCard
          title="Completed"
          value={completedCount}
          icon={<CheckCircle2 size={22} />}
          color="green"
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

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">All Orders</h2>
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
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-800">
                    {order.id}
                  </td>

                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-800">
                      {order.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {order.phone}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{order.date}</p>
                    <p className="mt-1 text-xs text-gray-400">{order.time}</p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {order.items.reduce(
                      (total, item) => total + item.quantity,
                      0
                    )}{" "}
                    items
                  </td>

                  <td className="px-6 py-4 font-semibold text-gray-800">
                    ₹{order.total.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4 text-xs text-gray-600">
                    {order.payment}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        title="View order"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      {getNextStatus(order.status) && (
                        <button
                          onClick={() =>
                            updateStatus(
                              order.id,
                              getNextStatus(order.status)
                            )
                          }
                          title={`Mark as ${getNextStatus(order.status)}`}
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                        >
                          <Check size={17} />
                        </button>
                      )}

                      {order.status === "Pending" && (
                        <button
                          onClick={() => updateStatus(order.id, "Rejected")}
                          title="Reject order"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <X size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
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

            <div className="space-y-5 p-5">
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

              <div className="rounded-xl bg-gray-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Package size={17} />
                  Ordered Items
                </div>

                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-gray-600">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-gray-800">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-between border-t border-gray-200 pt-3 font-bold">
                  <span>Total Amount</span>
                  <span>₹{selectedOrder.total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone size={17} />
                  {selectedOrder.phone}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">
                    Delivery Address:
                  </span>
                  <p className="mt-1">{selectedOrder.address}</p>
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">
                    Payment:
                  </span>{" "}
                  {selectedOrder.payment}
                </div>
              </div>

              {getNextStatus(selectedOrder.status) && (
                <button
                  onClick={() =>
                    updateStatus(
                      selectedOrder.id,
                      getNextStatus(selectedOrder.status)
                    )
                  }
                  className="w-full rounded-xl bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Mark as {getNextStatus(selectedOrder.status)}
                </button>
              )}

              {selectedOrder.status === "Pending" && (
                <button
                  onClick={() => updateStatus(selectedOrder.id, "Rejected")}
                  className="w-full rounded-xl border border-red-200 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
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
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">{value}</h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div>
      </div>
    </div>
  );
}
