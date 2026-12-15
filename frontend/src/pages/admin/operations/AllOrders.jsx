
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Eye,
  Download,
  ShoppingBag,
  CheckCircle,
  Clock,
  XCircle,
  Filter,
  RotateCcw,
} from "lucide-react";

const initialOrders = [
  {
    id: "ORD001",
    customer: "Aarav Sharma",
    phone: "+91 9876543210",
    kitchen: "Homely Kitchen",
    items: 3,
    amount: 450,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-12-14",
  },
  {
    id: "ORD002",
    customer: "Priya Singh",
    phone: "+91 9876543211",
    kitchen: "Healthy Tiffins",
    items: 2,
    amount: 320,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    status: "Preparing",
    date: "2026-12-14",
  },
  {
    id: "ORD003",
    customer: "Rahul Gupta",
    phone: "+91 9876543212",
    kitchen: "Daily Dabba",
    items: 4,
    amount: 650,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    status: "Cancelled",
    date: "2026-12-13",
  },
  {
    id: "ORD004",
    customer: "Neha Jain",
    phone: "+91 9876543213",
    kitchen: "Maa Ki Rasoi",
    items: 2,
    amount: 280,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    status: "Out for Delivery",
    date: "2026-12-13",
  },
  {
    id: "ORD005",
    customer: "Karan Mehta",
    phone: "+91 9876543214",
    kitchen: "Fresh Meal Box",
    items: 5,
    amount: 780,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    status: "Placed",
    date: "2026-12-12",
  },
  {
    id: "ORD006",
    customer: "Pooja Verma",
    phone: "+91 9876543215",
    kitchen: "Spice Junction",
    items: 2,
    amount: 350,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    status: "Confirmed",
    date: "2026-12-12",
  },
  {
    id: "ORD007",
    customer: "Ankit Patel",
    phone: "+91 9876543216",
    kitchen: "Homely Kitchen",
    items: 3,
    amount: 490,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    status: "Delivered",
    date: "2026-12-11",
  },
  {
    id: "ORD008",
    customer: "Riya Sharma",
    phone: "+91 9876543217",
    kitchen: "Healthy Tiffins",
    items: 1,
    amount: 180,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    status: "Cancelled",
    date: "2026-12-10",
  },
];

const statusStyles = {
  Delivered: "bg-green-100 text-green-700",
  Preparing: "bg-blue-100 text-blue-700",
  Confirmed: "bg-indigo-100 text-indigo-700",
  Placed: "bg-yellow-100 text-yellow-700",
  "Out for Delivery": "bg-purple-100 text-purple-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function AllOrders() {
  const navigate = useNavigate();

  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const stats = {
    total: orders.length,
    delivered: orders.filter((o) => o.status === "Delivered").length,
    pending: orders.filter(
      (o) => !["Delivered", "Cancelled"].includes(o.status)
    ).length,
    cancelled: orders.filter((o) => o.status === "Cancelled").length,
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.kitchen.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" || order.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, search, statusFilter, paymentFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / itemsPerPage)
  );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPaymentFilter("All");
    setCurrentPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Order ID",
      "Customer",
      "Kitchen",
      "Items",
      "Amount",
      "Payment Method",
      "Payment Status",
      "Order Status",
      "Date",
    ];

    const rows = filteredOrders.map((o) => [
      o.id,
      o.customer,
      o.kitchen,
      o.items,
      o.amount,
      o.paymentMethod,
      o.paymentStatus,
      o.status,
      o.date,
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
    link.download = "tiffinbox-all-orders.csv";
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
              All Orders
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Monitor and manage all platform orders.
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
            title="Total Orders"
            value={stats.total}
            icon={<ShoppingBag size={22} />}
            color="bg-blue-100 text-blue-600"
          />
          <StatCard
            title="Delivered"
            value={stats.delivered}
            icon={<CheckCircle size={22} />}
            color="bg-green-100 text-green-600"
          />
          <StatCard
            title="Pending / Processing"
            value={stats.pending}
            icon={<Clock size={22} />}
            color="bg-yellow-100 text-yellow-600"
          />
          <StatCard
            title="Cancelled"
            value={stats.cancelled}
            icon={<XCircle size={22} />}
            color="bg-red-100 text-red-600"
          />
        </div>

        {/* Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
            <Filter size={18} />
            Search & Filters
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search order, customer or kitchen..."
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
              <option value="All">All Order Statuses</option>
              <option value="Placed">Placed</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Preparing">Preparing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={paymentFilter}
              onChange={(e) => {
                setPaymentFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Payment Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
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

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Orders List
            </h2>
            <span className="text-sm text-gray-500">
              {filteredOrders.length} orders found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Kitchen</th>
                  <th className="px-5 py-4">Items</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedOrders.length > 0 ? (
                  paginatedOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4 font-semibold text-green-700">
                        {order.id}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {order.customer}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {order.phone}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {order.kitchen}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {order.items} items
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        ₹{order.amount.toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-gray-700">
                          {order.paymentMethod}
                        </p>
                        <span
                          className={`mt-1 inline-block rounded-full px-2 py-1 text-xs font-medium ${
                            order.paymentStatus === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                            statusStyles[order.status] ||
                            "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {new Date(order.date).toLocaleDateString("en-IN")}
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() =>
                            navigate(`/admin/orders/${order.id}`)
                          }
                          title="View order details"
                          className="rounded-lg p-2 text-green-600 transition hover:bg-green-50"
                        >
                          <Eye size={19} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No orders found. Try changing your filters.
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
              {filteredOrders.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}{" "}
              to{" "}
              {Math.min(currentPage * itemsPerPage, filteredOrders.length)}{" "}
              of {filteredOrders.length} orders
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white">
                {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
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
