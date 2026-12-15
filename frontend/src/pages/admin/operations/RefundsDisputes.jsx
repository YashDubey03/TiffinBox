
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  RefreshCcw,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Eye,
  X,
  Filter,
  MessageSquare,
  CalendarDays,
  ArrowUpRight,
  FileText,
  ShieldCheck,
} from "lucide-react";

const initialRequests = [
  {
    id: "REF001",
    orderId: "ORD001",
    customer: "Aarav Sharma",
    kitchen: "Homely Kitchen",
    amount: 450,
    date: "2026-12-10",
    reason: "Food quality issue",
    description: "The food delivered was cold and did not meet the expected quality.",
    paymentMethod: "UPI",
    status: "Pending",
    type: "Refund",
    transactionId: "TXN001",
    adminNote: "",
  },
  {
    id: "REF002",
    orderId: "ORD002",
    customer: "Priya Singh",
    kitchen: "Healthy Tiffins",
    amount: 320,
    date: "2026-12-11",
    reason: "Order not delivered",
    description: "The order was marked delivered but I never received it.",
    paymentMethod: "Card",
    status: "Approved",
    type: "Refund",
    transactionId: "TXN002",
    adminNote: "Refund approved after checking delivery records.",
  },
  {
    id: "REF003",
    orderId: "ORD003",
    customer: "Rahul Gupta",
    kitchen: "Daily Dabba",
    amount: 800,
    date: "2026-12-12",
    reason: "Wrong items received",
    description: "Received a different meal than the one selected.",
    paymentMethod: "UPI",
    status: "Completed",
    type: "Refund",
    transactionId: "TXN003",
    adminNote: "Refund completed in demo records.",
  },
  {
    id: "REF004",
    orderId: "ORD004",
    customer: "Neha Jain",
    kitchen: "Maa Ki Rasoi",
    amount: 600,
    date: "2026-12-13",
    reason: "Duplicate payment",
    description: "I was charged twice for the same order.",
    paymentMethod: "UPI",
    status: "Pending",
    type: "Dispute",
    transactionId: "TXN004",
    adminNote: "",
  },
  {
    id: "REF005",
    orderId: "ORD005",
    customer: "Karan Mehta",
    kitchen: "Fresh Meal Box",
    amount: 250,
    date: "2026-12-13",
    reason: "Order cancelled",
    description: "The kitchen cancelled my order but the payment was deducted.",
    paymentMethod: "Card",
    status: "Rejected",
    type: "Refund",
    transactionId: "TXN005",
    adminNote: "Demo rejection: cancellation refund is not eligible under this sample policy.",
  },
  {
    id: "REF006",
    orderId: "ORD006",
    customer: "Pooja Verma",
    kitchen: "Spice Junction",
    amount: 500,
    date: "2026-12-14",
    reason: "Missing food items",
    description: "Two items from my meal package were missing.",
    paymentMethod: "COD",
    status: "Pending",
    type: "Dispute",
    transactionId: "TXN006",
    adminNote: "",
  },
  {
    id: "REF007",
    orderId: "ORD007",
    customer: "Ankit Patel",
    kitchen: "Homely Kitchen",
    amount: 350,
    date: "2026-12-14",
    reason: "Poor packaging",
    description: "The packaging was damaged when the order arrived.",
    paymentMethod: "UPI",
    status: "Completed",
    type: "Refund",
    transactionId: "TXN007",
    adminNote: "Refund marked complete in demo.",
  },
  {
    id: "REF008",
    orderId: "ORD008",
    customer: "Riya Sharma",
    kitchen: "Healthy Tiffins",
    amount: 900,
    date: "2026-12-15",
    reason: "Subscription billing issue",
    description: "I was charged for a subscription period I had already cancelled.",
    paymentMethod: "Card",
    status: "Pending",
    type: "Dispute",
    transactionId: "TXN008",
    adminNote: "",
  },
];

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-blue-50 text-blue-700",
  Rejected: "bg-red-50 text-red-700",
  Completed: "bg-green-50 text-green-700",
};

export default function RefundsDisputes() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [decisionModal, setDecisionModal] = useState(null);
  const [decisionReason, setDecisionReason] = useState("");
  const [toast, setToast] = useState("");

  const stats = useMemo(() => ({
    total: requests.length,
    pending: requests.filter((r) => r.status === "Pending").length,
    approved: requests.filter((r) => r.status === "Approved").length,
    rejected: requests.filter((r) => r.status === "Rejected").length,
    completed: requests.filter((r) => r.status === "Completed").length,
    totalAmount: requests.reduce((sum, r) => sum + r.amount, 0),
    pendingAmount: requests
      .filter((r) => r.status === "Pending")
      .reduce((sum, r) => sum + r.amount, 0),
    refundedAmount: requests
      .filter((r) => r.status === "Completed")
      .reduce((sum, r) => sum + r.amount, 0),
  }), [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const query = search.toLowerCase();

      const matchesSearch =
        request.id.toLowerCase().includes(query) ||
        request.orderId.toLowerCase().includes(query) ||
        request.customer.toLowerCase().includes(query) ||
        request.kitchen.toLowerCase().includes(query) ||
        request.reason.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      const matchesType =
        typeFilter === "All" || request.type === typeFilter;

      const matchesTab =
        activeTab === "all" ||
        (activeTab === "refunds" && request.type === "Refund") ||
        (activeTab === "disputes" && request.type === "Dispute");

      return matchesSearch && matchesStatus && matchesType && matchesTab;
    });
  }, [requests, search, statusFilter, typeFilter, activeTab]);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const openDecision = (request, decision) => {
    setDecisionModal({ request, decision });
    setDecisionReason("");
  };

  const submitDecision = () => {
    if (!decisionModal) return;

    if (decisionReason.trim().length < 5) {
      showToast("Please enter a reason (at least 5 characters).");
      return;
    }

    const { request, decision } = decisionModal;
    const newStatus = decision === "approve" ? "Approved" : "Rejected";

    setRequests((previous) =>
      previous.map((item) =>
        item.id === request.id
          ? { ...item, status: newStatus, adminNote: decisionReason.trim() }
          : item
      )
    );

    if (selectedRequest?.id === request.id) {
      setSelectedRequest({
        ...request,
        status: newStatus,
        adminNote: decisionReason.trim(),
      });
    }

    setDecisionModal(null);
    showToast(`Request ${newStatus.toLowerCase()} successfully.`);
  };

  const markCompleted = (request) => {
    setRequests((previous) =>
      previous.map((item) =>
        item.id === request.id
          ? { ...item, status: "Completed" }
          : item
      )
    );

    if (selectedRequest?.id === request.id) {
      setSelectedRequest({ ...request, status: "Completed" });
    }

    showToast("Request marked as completed.");
  };

  const exportCSV = () => {
    const headers = [
      "Request ID",
      "Order ID",
      "Customer",
      "Kitchen",
      "Type",
      "Reason",
      "Amount",
      "Payment Method",
      "Status",
      "Date",
      "Admin Note",
    ];

    const rows = filteredRequests.map((r) =>
      [
        r.id, r.orderId, r.customer, r.kitchen, r.type,
        r.reason, r.amount, r.paymentMethod, r.status,
        r.date, r.adminNote,
      ]
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );

    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tiffinbox-refunds-disputes.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("CSV exported successfully.");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {toast && (
        <div className="fixed right-5 top-5 z-[100] rounded-xl bg-slate-900 px-5 py-3 text-sm text-white shadow-xl">
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm text-slate-500">
              Admin / Finance / <span className="text-green-700">Refunds & Disputes</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Refunds & Disputes
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Review customer refund requests and resolve order disputes.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
          >
            <Download size={17} /> Export CSV
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Requests" value={stats.total} icon={FileText} />
          <StatCard title="Pending Requests" value={stats.pending} icon={Clock} />
          <StatCard title="Approved Requests" value={stats.approved} icon={CheckCircle2} />
          <StatCard title="Completed Refunds" value={stats.completed} icon={RefreshCcw} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <SummaryCard
            title="Pending Amount"
            value={money(stats.pendingAmount)}
            description="Amount awaiting review"
            icon={AlertTriangle}
          />
          <SummaryCard
            title="Refunded Amount"
            value={money(stats.refundedAmount)}
            description="Marked completed in demo"
            icon={IndianRupee}
          />
          <SummaryCard
            title="Total Requested"
            value={money(stats.totalAmount)}
            description="Across all requests"
            icon={TrendingIcon}
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-wrap gap-2 border-b border-slate-100 px-5 pt-4">
            {[
              ["all", "All Requests"],
              ["refunds", "Refund Requests"],
              ["disputes", "Disputes"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`border-b-2 px-4 py-3 text-sm font-semibold ${
                  activeTab === key
                    ? "border-green-600 text-green-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">Request Management</h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRequests.length} records found
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID, customer, kitchen..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-green-500 sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Completed">Completed</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
              >
                <option value="All">All Types</option>
                <option value="Refund">Refund</option>
                <option value="Dispute">Dispute</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  {[
                    "Request",
                    "Customer",
                    "Kitchen",
                    "Type / Reason",
                    "Amount",
                    "Date",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <th key={heading} className="px-5 py-4 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{request.id}</p>
                      <p className="text-xs text-slate-400">{request.orderId}</p>
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {request.customer}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {request.kitchen}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          request.type === "Refund"
                            ? "bg-purple-50 text-purple-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        {request.type}
                      </span>
                      <p className="mt-2 text-xs text-slate-500">{request.reason}</p>
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-900">
                      {money(request.amount)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">{request.date}</td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[request.status]}`}>
                        {request.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSelectedRequest(request)}
                          title="View details"
                          className="rounded-lg p-2 text-slate-500 hover:bg-green-50 hover:text-green-700"
                        >
                          <Eye size={17} />
                        </button>

                        {request.status === "Pending" && (
                          <>
                            <button
                              onClick={() => openDecision(request, "approve")}
                              title="Approve"
                              className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                            >
                              <CheckCircle2 size={17} />
                            </button>
                            <button
                              onClick={() => openDecision(request, "reject")}
                              title="Reject"
                              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            >
                              <XCircle size={17} />
                            </button>
                          </>
                        )}

                        {request.status === "Approved" && (
                          <button
                            onClick={() => markCompleted(request)}
                            title="Mark completed"
                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <RefreshCcw size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredRequests.length === 0 && (
                  <tr>
                    <td colSpan="8" className="px-5 py-12 text-center text-slate-500">
                      No refund requests or disputes found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedRequest && (
        <Modal
          title="Request Details"
          onClose={() => setSelectedRequest(null)}
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-slate-50 p-4">
              <div>
                <p className="text-xs text-slate-500">Request ID</p>
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedRequest.id}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Order: {selectedRequest.orderId}
                </p>
              </div>

              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedRequest.status]}`}>
                {selectedRequest.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Info label="Customer" value={selectedRequest.customer} />
              <Info label="Kitchen" value={selectedRequest.kitchen} />
              <Info label="Request Type" value={selectedRequest.type} />
              <Info label="Reason" value={selectedRequest.reason} />
              <Info label="Amount" value={money(selectedRequest.amount)} />
              <Info label="Payment Method" value={selectedRequest.paymentMethod} />
              <Info label="Transaction ID" value={selectedRequest.transactionId} />
              <Info label="Request Date" value={selectedRequest.date} />
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">
                Customer Description
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {selectedRequest.description}
              </p>
            </div>

            {selectedRequest.adminNote && (
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-xs font-semibold text-blue-700">Admin Note</p>
                <p className="mt-2 text-sm text-blue-900">{selectedRequest.adminNote}</p>
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2">
              {selectedRequest.status === "Pending" && (
                <>
                  <button
                    onClick={() => openDecision(selectedRequest, "reject")}
                    className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Reject Request
                  </button>
                  <button
                    onClick={() => openDecision(selectedRequest, "approve")}
                    className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    Approve Request
                  </button>
                </>
              )}

              {selectedRequest.status === "Approved" && (
                <button
                  onClick={() => markCompleted(selectedRequest)}
                  className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Mark as Completed
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}

      {decisionModal && (
        <Modal
          title={decisionModal.decision === "approve" ? "Approve Request" : "Reject Request"}
          onClose={() => setDecisionModal(null)}
        >
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                {decisionModal.request.id} · {decisionModal.request.customer}
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                {money(decisionModal.request.amount)}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                {decisionModal.decision === "approve"
                  ? "Approval Note"
                  : "Rejection Reason"}
              </label>
              <textarea
                rows="4"
                value={decisionReason}
                onChange={(e) => setDecisionReason(e.target.value)}
                placeholder="Enter the reason for this decision..."
                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-green-500"
              />
              <p className="mt-1 text-xs text-slate-400">
                At least 5 characters required.
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDecisionModal(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={submitDecision}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white ${
                  decisionModal.decision === "approve"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Confirm {decisionModal.decision === "approve" ? "Approval" : "Rejection"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="rounded-xl bg-green-50 p-3 text-green-700">
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function SummaryCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <Icon size={20} className="text-green-700" />
      </div>
      <p className="mt-3 text-xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function TrendingIcon({ size = 20, className = "" }) {
  return <ArrowUpRight size={size} className={className} />;
}
