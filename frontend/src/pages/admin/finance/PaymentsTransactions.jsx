
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  IndianRupee,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCcw,
  CreditCard,
  Wallet,
  X,
  RotateCcw,
} from "lucide-react";

const initialTransactions = [
  {
    id: "TXN001",
    orderId: "ORD001",
    customer: "Aarav Sharma",
    kitchen: "Homely Kitchen",
    amount: 450,
    method: "UPI",
    provider: "PhonePe",
    status: "Successful",
    date: "2026-12-14",
    time: "10:30 AM",
    reference: "PP20261214001",
  },
  {
    id: "TXN002",
    orderId: "ORD002",
    customer: "Priya Singh",
    kitchen: "Healthy Tiffins",
    amount: 320,
    method: "COD",
    provider: "Cash on Delivery",
    status: "Pending",
    date: "2026-12-14",
    time: "11:15 AM",
    reference: "COD20261214002",
  },
  {
    id: "TXN003",
    orderId: "ORD003",
    customer: "Rahul Gupta",
    kitchen: "Daily Dabba",
    amount: 650,
    method: "Card",
    provider: "Razorpay",
    status: "Refunded",
    date: "2026-12-13",
    time: "09:45 AM",
    reference: "RP20261213003",
  },
  {
    id: "TXN004",
    orderId: "ORD004",
    customer: "Neha Jain",
    kitchen: "Maa Ki Rasoi",
    amount: 280,
    method: "UPI",
    provider: "Google Pay",
    status: "Successful",
    date: "2026-12-13",
    time: "01:20 PM",
    reference: "GP20261213004",
  },
  {
    id: "TXN005",
    orderId: "ORD005",
    customer: "Karan Mehta",
    kitchen: "Fresh Meal Box",
    amount: 780,
    method: "Card",
    provider: "Razorpay",
    status: "Failed",
    date: "2026-12-12",
    time: "02:10 PM",
    reference: "RP20261212005",
  },
  {
    id: "TXN006",
    orderId: "ORD006",
    customer: "Pooja Verma",
    kitchen: "Spice Junction",
    amount: 350,
    method: "UPI",
    provider: "PhonePe",
    status: "Successful",
    date: "2026-12-12",
    time: "04:30 PM",
    reference: "PP20261212006",
  },
  {
    id: "TXN007",
    orderId: "ORD007",
    customer: "Ankit Patel",
    kitchen: "Homely Kitchen",
    amount: 490,
    method: "COD",
    provider: "Cash on Delivery",
    status: "Pending",
    date: "2026-12-11",
    time: "12:00 PM",
    reference: "COD20261211007",
  },
  {
    id: "TXN008",
    orderId: "ORD008",
    customer: "Riya Sharma",
    kitchen: "Healthy Tiffins",
    amount: 180,
    method: "UPI",
    provider: "Google Pay",
    status: "Successful",
    date: "2026-12-10",
    time: "05:15 PM",
    reference: "GP20261210008",
  },
];

const statusStyles = {
  Successful: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Failed: "bg-red-100 text-red-700",
  Refunded: "bg-purple-100 text-purple-700",
};

const formatAmount = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function PaymentsTransactions() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [refundTarget, setRefundTarget] = useState(null);

  const itemsPerPage = 6;

  const stats = {
    total: transactions.length,
    successful: transactions.filter((t) => t.status === "Successful").length,
    pending: transactions.filter((t) => t.status === "Pending").length,
    failed: transactions.filter((t) => t.status === "Failed").length,
    volume: transactions
      .filter((t) => t.status === "Successful")
      .reduce((sum, t) => sum + t.amount, 0),
    refunded: transactions
      .filter((t) => t.status === "Refunded")
      .reduce((sum, t) => sum + t.amount, 0),
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const query = search.toLowerCase();

      const matchesSearch =
        transaction.id.toLowerCase().includes(query) ||
        transaction.orderId.toLowerCase().includes(query) ||
        transaction.customer.toLowerCase().includes(query) ||
        transaction.kitchen.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || transaction.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || transaction.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [transactions, search, statusFilter, methodFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / itemsPerPage)
  );

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const updateStatus = (id, newStatus) => {
    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === id
          ? { ...transaction, status: newStatus }
          : transaction
      )
    );

    setSelectedTransaction((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const processRefund = () => {
    if (!refundTarget) return;

    updateStatus(refundTarget.id, "Refunded");
    setRefundTarget(null);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setMethodFilter("All");
    setCurrentPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Order ID",
      "Customer",
      "Kitchen",
      "Amount",
      "Payment Method",
      "Provider",
      "Status",
      "Date",
      "Time",
      "Reference",
    ];

    const rows = filteredTransactions.map((t) => [
      t.id,
      t.orderId,
      t.customer,
      t.kitchen,
      t.amount,
      t.method,
      t.provider,
      t.status,
      t.date,
      t.time,
      t.reference,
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
    link.download = "tiffinbox-transactions.csv";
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
              Payments & Transactions
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Track customer payments, transaction history and refunds.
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
            title="Total Transactions"
            value={stats.total}
            icon={<CreditCard size={22} />}
            color="bg-blue-100 text-blue-600"
          />

          <StatCard
            title="Successful Payments"
            value={stats.successful}
            icon={<CheckCircle size={22} />}
            color="bg-green-100 text-green-600"
          />

          <StatCard
            title="Pending Payments"
            value={stats.pending}
            icon={<Clock size={22} />}
            color="bg-yellow-100 text-yellow-600"
          />

          <StatCard
            title="Failed Payments"
            value={stats.failed}
            icon={<XCircle size={22} />}
            color="bg-red-100 text-red-600"
          />
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 p-6 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-50">
                  Successful Payment Volume
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {formatAmount(stats.volume)}
                </h2>
              </div>
              <div className="rounded-xl bg-white/20 p-3">
                <IndianRupee size={26} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Refunded Amount
                </p>
                <h2 className="mt-2 text-3xl font-bold text-purple-700">
                  {formatAmount(stats.refunded)}
                </h2>
              </div>
              <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                <RefreshCcw size={26} />
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
            <Search size={18} />
            Search & Filters
          </h2>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search transaction, order, customer..."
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
              <option value="All">All Payment Statuses</option>
              <option value="Successful">Successful</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
              <option value="Refunded">Refunded</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => {
                setMethodFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Payment Methods</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="COD">Cash on Delivery</option>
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

        {/* Transactions Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Transaction History
            </h2>
            <span className="text-sm text-gray-500">
              {filteredTransactions.length} records found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Transaction ID</th>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Kitchen</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Method</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedTransactions.length > 0 ? (
                  paginatedTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4 font-semibold text-green-700">
                        {transaction.id}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {transaction.orderId}
                      </td>

                      <td className="px-5 py-4 text-gray-800">
                        {transaction.customer}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {transaction.kitchen}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {formatAmount(transaction.amount)}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {transaction.method}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        <p>{formatDate(transaction.date)}</p>
                        <p className="mt-1 text-xs text-gray-400">
                          {transaction.time}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                            statusStyles[transaction.status]
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() =>
                            setSelectedTransaction(transaction)
                          }
                          title="View transaction"
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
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
                      No transactions found.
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
              {filteredTransactions.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}{" "}
              to{" "}
              {Math.min(
                currentPage * itemsPerPage,
                filteredTransactions.length
              )}{" "}
              of {filteredTransactions.length} transactions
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

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Transaction Details
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedTransaction.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedTransaction(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <DetailRow
                label="Transaction ID"
                value={selectedTransaction.id}
              />
              <DetailRow
                label="Order ID"
                value={selectedTransaction.orderId}
              />
              <DetailRow
                label="Customer"
                value={selectedTransaction.customer}
              />
              <DetailRow
                label="Kitchen"
                value={selectedTransaction.kitchen}
              />
              <DetailRow
                label="Amount"
                value={formatAmount(selectedTransaction.amount)}
              />
              <DetailRow
                label="Payment Method"
                value={selectedTransaction.method}
              />
              <DetailRow
                label="Payment Provider"
                value={selectedTransaction.provider}
              />
              <DetailRow
                label="Reference Number"
                value={selectedTransaction.reference}
              />
              <DetailRow
                label="Transaction Date"
                value={`${formatDate(selectedTransaction.date)} at ${selectedTransaction.time}`}
              />

              <div className="flex items-center justify-between border-t pt-4">
                <span className="text-sm text-gray-500">
                  Payment Status
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyles[selectedTransaction.status]
                  }`}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <div className="flex justify-end gap-2 border-t pt-4">
                {selectedTransaction.status === "Successful" && (
                  <button
                    onClick={() => {
                      setRefundTarget(selectedTransaction);
                      setSelectedTransaction(null);
                    }}
                    className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
                  >
                    Process Refund
                  </button>
                )}

                <button
                  onClick={() => setSelectedTransaction(null)}
                  className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Refund Confirmation Modal */}
      {refundTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
              <RefreshCcw size={24} />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Process Refund?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Confirm a demo refund of{" "}
              <strong>{formatAmount(refundTarget.amount)}</strong> for
              transaction <strong>{refundTarget.id}</strong>.
            </p>

            <p className="mt-2 text-xs text-red-500">
              This only changes the local demo status. No real money will be refunded.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setRefundTarget(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={processRefund}
                className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
              >
                Confirm Refund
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
      <span className="break-all text-sm font-medium text-gray-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}