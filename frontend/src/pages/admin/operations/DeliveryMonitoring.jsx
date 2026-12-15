
import { useMemo, useState } from "react";
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Search,
  Eye,
  X,
  Phone,
  Package,
  User,
  Bike,
  Download,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Navigation,
} from "lucide-react";

const initialDeliveries = [
  {
    id: "DEL001",
    orderId: "ORD001",
    customer: "Aarav Sharma",
    customerPhone: "+91 98765 43210",
    kitchen: "Homely Kitchen",
    partner: "Rahul Verma",
    partnerPhone: "+91 98765 12345",
    pickup: "Vijay Nagar, Indore",
    destination: "Palasia, Indore",
    status: "Delivered",
    payment: "Paid",
    amount: 40,
    assignedAt: "15 Dec 2026, 10:15 AM",
    expectedAt: "15 Dec 2026, 11:00 AM",
    deliveredAt: "15 Dec 2026, 10:52 AM",
    notes: "Delivered successfully to customer.",
  },
  {
    id: "DEL002",
    orderId: "ORD002",
    customer: "Priya Singh",
    customerPhone: "+91 98765 11122",
    kitchen: "Healthy Tiffins",
    partner: "Amit Yadav",
    partnerPhone: "+91 98765 22233",
    pickup: "Arera Colony, Bhopal",
    destination: "MP Nagar, Bhopal",
    status: "Out for Delivery",
    payment: "COD",
    amount: 55,
    assignedAt: "15 Dec 2026, 11:00 AM",
    expectedAt: "15 Dec 2026, 11:45 AM",
    deliveredAt: "",
    notes: "Partner has picked up the order.",
  },
  {
    id: "DEL003",
    orderId: "ORD003",
    customer: "Rahul Gupta",
    customerPhone: "+91 98765 33344",
    kitchen: "Daily Dabba",
    partner: "Suresh Patel",
    partnerPhone: "+91 98765 44455",
    pickup: "Bhawarkua, Indore",
    destination: "Rau, Indore",
    status: "Preparing for Pickup",
    payment: "Paid",
    amount: 45,
    assignedAt: "15 Dec 2026, 11:30 AM",
    expectedAt: "15 Dec 2026, 12:30 PM",
    deliveredAt: "",
    notes: "Waiting for kitchen to hand over the order.",
  },
  {
    id: "DEL004",
    orderId: "ORD004",
    customer: "Neha Jain",
    customerPhone: "+91 98765 55566",
    kitchen: "Maa Ki Rasoi",
    partner: "Vikas Sharma",
    partnerPhone: "+91 98765 66677",
    pickup: "Freeganj, Ujjain",
    destination: "Nanakhheda, Ujjain",
    status: "Delayed",
    payment: "Paid",
    amount: 60,
    assignedAt: "15 Dec 2026, 09:30 AM",
    expectedAt: "15 Dec 2026, 10:15 AM",
    deliveredAt: "",
    notes: "Delivery delayed due to traffic.",
  },
  {
    id: "DEL005",
    orderId: "ORD005",
    customer: "Karan Mehta",
    customerPhone: "+91 98765 77788",
    kitchen: "Fresh Meal Box",
    partner: "Not Assigned",
    partnerPhone: "",
    pickup: "Scheme 54, Indore",
    destination: "Scheme 78, Indore",
    status: "Pending Assignment",
    payment: "COD",
    amount: 35,
    assignedAt: "15 Dec 2026, 12:00 PM",
    expectedAt: "15 Dec 2026, 01:00 PM",
    deliveredAt: "",
    notes: "Waiting for a delivery partner.",
  },
  {
    id: "DEL006",
    orderId: "ORD006",
    customer: "Pooja Verma",
    customerPhone: "+91 98765 88899",
    kitchen: "Spice Junction",
    partner: "Rohit Singh",
    partnerPhone: "+91 98765 99900",
    pickup: "Thatipur, Gwalior",
    destination: "City Centre, Gwalior",
    status: "Delivered",
    payment: "Paid",
    amount: 50,
    assignedAt: "14 Dec 2026, 01:00 PM",
    expectedAt: "14 Dec 2026, 01:45 PM",
    deliveredAt: "14 Dec 2026, 01:38 PM",
    notes: "Order handed over successfully.",
  },
  {
    id: "DEL007",
    orderId: "ORD007",
    customer: "Ankit Patel",
    customerPhone: "+91 98765 10101",
    kitchen: "Homely Kitchen",
    partner: "Not Assigned",
    partnerPhone: "",
    pickup: "Vijay Nagar, Indore",
    destination: "Bengali Square, Indore",
    status: "Cancelled",
    payment: "Refunded",
    amount: 40,
    assignedAt: "14 Dec 2026, 02:00 PM",
    expectedAt: "14 Dec 2026, 02:45 PM",
    deliveredAt: "",
    notes: "Delivery cancelled by customer.",
  },
  {
    id: "DEL008",
    orderId: "ORD008",
    customer: "Riya Sharma",
    customerPhone: "+91 98765 20202",
    kitchen: "Healthy Tiffins",
    partner: "Amit Yadav",
    partnerPhone: "+91 98765 22233",
    pickup: "Arera Colony, Bhopal",
    destination: "Kolar Road, Bhopal",
    status: "Picked Up",
    payment: "Paid",
    amount: 55,
    assignedAt: "15 Dec 2026, 12:15 PM",
    expectedAt: "15 Dec 2026, 01:00 PM",
    deliveredAt: "",
    notes: "Order picked up from the kitchen.",
  },
];

const statusStyles = {
  Delivered: "bg-green-100 text-green-700",
  "Out for Delivery": "bg-blue-100 text-blue-700",
  "Picked Up": "bg-indigo-100 text-indigo-700",
  "Preparing for Pickup": "bg-amber-100 text-amber-700",
  "Pending Assignment": "bg-gray-100 text-gray-700",
  Delayed: "bg-red-100 text-red-700",
  Cancelled: "bg-gray-200 text-gray-600",
};

const deliveryStatuses = [
  "Pending Assignment",
  "Preparing for Pickup",
  "Picked Up",
  "Out for Delivery",
  "Delivered",
  "Delayed",
  "Cancelled",
];

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
      statusStyles[status] || "bg-gray-100 text-gray-700"
    }`}
  >
    {status}
  </span>
);

export default function DeliveryMonitoring() {
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState("");

  const pageSize = 6;

  const stats = useMemo(() => {
    return {
      total: deliveries.length,
      delivered: deliveries.filter((d) => d.status === "Delivered").length,
      inTransit: deliveries.filter((d) =>
        ["Picked Up", "Out for Delivery"].includes(d.status)
      ).length,
      delayed: deliveries.filter((d) => d.status === "Delayed").length,
      unassigned: deliveries.filter(
        (d) => d.status === "Pending Assignment"
      ).length,
    };
  }, [deliveries]);

  const filteredDeliveries = useMemo(() => {
    return deliveries.filter((delivery) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        delivery.id,
        delivery.orderId,
        delivery.customer,
        delivery.kitchen,
        delivery.partner,
        delivery.destination,
      ].some((value) => value.toLowerCase().includes(searchText));

      const matchesStatus =
        statusFilter === "All" || delivery.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" || delivery.payment === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [deliveries, search, statusFilter, paymentFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDeliveries.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedDeliveries = filteredDeliveries.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const updateStatus = (deliveryId, newStatus) => {
    setDeliveries((prev) =>
      prev.map((delivery) =>
        delivery.id === deliveryId
          ? {
              ...delivery,
              status: newStatus,
              deliveredAt:
                newStatus === "Delivered"
                  ? "15 Dec 2026, Updated manually"
                  : delivery.deliveredAt,
            }
          : delivery
      )
    );

    setSelectedDelivery((prev) =>
      prev && prev.id === deliveryId
        ? {
            ...prev,
            status: newStatus,
            deliveredAt:
              newStatus === "Delivered"
                ? "15 Dec 2026, Updated manually"
                : prev.deliveredAt,
          }
        : prev
    );

    showToast(`Delivery status updated to ${newStatus}`);
  };

  const exportCSV = () => {
    const headers = [
      "Delivery ID",
      "Order ID",
      "Customer",
      "Kitchen",
      "Delivery Partner",
      "Pickup",
      "Destination",
      "Status",
      "Payment",
      "Delivery Fee",
    ];

    const rows = filteredDeliveries.map((d) => [
      d.id,
      d.orderId,
      d.customer,
      d.kitchen,
      d.partner,
      d.pickup,
      d.destination,
      d.status,
      d.payment,
      d.amount,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tiffinbox-deliveries.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPaymentFilter("All");
    setPage(1);
  };

  const statCards = [
    {
      label: "Total Deliveries",
      value: stats.total,
      icon: Truck,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Delivered",
      value: stats.delivered,
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "In Transit",
      value: stats.inTransit,
      icon: Navigation,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Delayed",
      value: stats.delayed,
      icon: AlertCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      label: "Unassigned",
      value: stats.unassigned,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm text-gray-500">
              <span>Admin</span>
              <span>/</span>
              <span className="text-green-700">Delivery Monitoring</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Delivery Monitoring
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Monitor delivery orders, partners and delivery statuses.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
          >
            <Download size={17} />
            Export Deliveries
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

        {/* Delivery overview */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Bike className="text-green-600" size={21} />
            <h2 className="font-bold text-gray-900">Delivery Overview</h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-green-50 p-4">
              <p className="text-sm text-green-700">Successfully Delivered</p>
              <p className="mt-1 text-xl font-bold text-green-800">
                {stats.delivered} orders
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-sm text-blue-700">Currently Moving</p>
              <p className="mt-1 text-xl font-bold text-blue-800">
                {stats.inTransit} orders
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-sm text-amber-700">Awaiting Assignment</p>
              <p className="mt-1 text-xl font-bold text-amber-800">
                {stats.unassigned} orders
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs text-gray-400">
            Demo overview based on sample delivery records. This is not a live
            map or real-time GPS feed.
          </p>
        </div>

        {/* Search and filters */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="font-bold text-gray-900">All Deliveries</h2>

            <button
              onClick={resetFilters}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
            >
              <RefreshCw size={15} />
              Reset filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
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
                placeholder="Search delivery, order, customer..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Delivery Statuses</option>
              {deliveryStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select
              value={paymentFilter}
              onChange={(e) => {
                setPaymentFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Payment Types</option>
              <option value="Paid">Paid</option>
              <option value="COD">COD</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>
        </div>

        {/* Deliveries table */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">Delivery Records</h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredDeliveries.length} records found
              </p>
            </div>

            <div className="rounded-lg bg-green-50 p-2 text-green-700">
              <Package size={19} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Delivery / Order</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Delivery Partner</th>
                  <th className="px-5 py-4 font-semibold">Destination</th>
                  <th className="px-5 py-4 font-semibold">Delivery Status</th>
                  <th className="px-5 py-4 font-semibold">Fee</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedDeliveries.map((delivery) => (
                  <tr
                    key={delivery.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {delivery.id}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {delivery.orderId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {delivery.customer}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {delivery.kitchen}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {delivery.partner}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {delivery.partnerPhone || "Not assigned"}
                      </p>
                    </td>

                    <td className="max-w-[210px] px-5 py-4">
                      <div className="flex items-start gap-2">
                        <MapPin
                          size={15}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        <span className="text-sm text-gray-600">
                          {delivery.destination}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={delivery.status} />
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        ₹{delivery.amount}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {delivery.payment}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedDelivery(delivery)}
                        title="View delivery details"
                        className="rounded-lg p-2 text-green-700 transition hover:bg-green-50"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {paginatedDeliveries.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-14 text-center">
                      <Truck
                        size={35}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="font-semibold text-gray-700">
                        No deliveries found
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
              {filteredDeliveries.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to {Math.min(currentPage * pageSize, filteredDeliveries.length)}{" "}
              of {filteredDeliveries.length} deliveries
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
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
                className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Details Modal */}
      {selectedDelivery && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={() => setSelectedDelivery(null)}
        >
          <div
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Delivery Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedDelivery.id} · {selectedDelivery.orderId}
                </p>
              </div>

              <button
                onClick={() => setSelectedDelivery(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">Current status</p>
                  <div className="mt-2">
                    <StatusBadge status={selectedDelivery.status} />
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Delivery fee</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    ₹{selectedDelivery.amount}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-green-700">
                    <User size={17} />
                    <p className="text-sm font-semibold">Customer</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {selectedDelivery.customer}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {selectedDelivery.customerPhone}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-green-700">
                    <Bike size={17} />
                    <p className="text-sm font-semibold">Delivery Partner</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {selectedDelivery.partner}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {selectedDelivery.partnerPhone || "No partner assigned"}
                  </p>
                </div>
              </div>

              {selectedDelivery.partnerPhone && (
                <a
                  href={`tel:${selectedDelivery.partnerPhone}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-green-200 px-4 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                >
                  <Phone size={17} />
                  Call Delivery Partner
                </a>
              )}

              <div className="rounded-xl border border-gray-100 p-4">
                <h3 className="mb-4 font-semibold text-gray-900">
                  Delivery Route
                </h3>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="mt-1 rounded-full bg-green-100 p-2 text-green-700">
                      <Package size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase text-gray-400">
                        Pickup location
                      </p>
                      <p className="mt-1 font-medium text-gray-800">
                        {selectedDelivery.pickup}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        {selectedDelivery.kitchen}
                      </p>
                    </div>
                  </div>

                  <div className="ml-4 h-5 border-l-2 border-dashed border-gray-300" />

                  <div className="flex gap-3">
                    <div className="mt-1 rounded-full bg-red-100 p-2 text-red-600">
                      <MapPin size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase text-gray-400">
                        Delivery destination
                      </p>
                      <p className="mt-1 font-medium text-gray-800">
                        {selectedDelivery.destination}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        {selectedDelivery.customer}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                  This route is a text-based demo. It does not show actual
                  distance, navigation or live partner location.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Assigned at</p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {selectedDelivery.assignedAt}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Expected delivery</p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {selectedDelivery.expectedAt}
                  </p>
                </div>

                {selectedDelivery.deliveredAt && (
                  <div className="rounded-xl bg-green-50 p-4 sm:col-span-2">
                    <p className="text-xs text-green-700">Delivered at</p>
                    <p className="mt-1 text-sm font-semibold text-green-800">
                      {selectedDelivery.deliveredAt}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Update Delivery Status
                </label>

                <select
                  value={selectedDelivery.status}
                  onChange={(e) =>
                    updateStatus(selectedDelivery.id, e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                >
                  {deliveryStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-700">
                  Delivery Notes
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  {selectedDelivery.notes}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 p-5">
              <button
                onClick={() => setSelectedDelivery(null)}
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
