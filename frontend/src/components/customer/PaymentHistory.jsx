
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  IndianRupee,
  Wallet,
  CheckCircle2,
  Clock,
  XCircle,
  RefreshCw,
  CreditCard,
  Receipt,
  Eye,
  X,
  CalendarDays,
  Filter,
  ArrowDownLeft,
  ArrowUpRight,
  Utensils,
  Package,
  ChevronRight,
  FileText,
} from "lucide-react";

const initialPayments = [
  {
    id: "TXN987654321",
    orderId: "ORD-1001",
    subscriptionId: "SUB-1001",
    kitchen: "Maa Ki Rasoi",
    type: "Subscription",
    description: "Monthly Meal Subscription",
    date: "2026-12-01",
    amount: 3500,
    method: "UPI",
    provider: "Google Pay",
    status: "Success",
    paymentType: "Online",
    transactionRef: "UPI202612019876",
    refundAmount: 0,
    refundDate: null,
  },
  {
    id: "TXN987654322",
    orderId: "ORD-1002",
    subscriptionId: null,
    kitchen: "Healthy Tiffin Hub",
    type: "Meal Order",
    description: "Lunch - Special Thali",
    date: "2026-12-05",
    amount: 150,
    method: "Card",
    provider: "Visa Card",
    status: "Success",
    paymentType: "Online",
    transactionRef: "CARD202612051234",
    refundAmount: 0,
    refundDate: null,
  },
  {
    id: "TXN987654323",
    orderId: "ORD-1003",
    subscriptionId: null,
    kitchen: "Ghar Ka Khana",
    type: "Meal Order",
    description: "Dinner - Regular Thali",
    date: "2026-12-07",
    amount: 120,
    method: "UPI",
    provider: "PhonePe",
    status: "Pending",
    paymentType: "Online",
    transactionRef: "UPI202612071234",
    refundAmount: 0,
    refundDate: null,
  },
  {
    id: "TXN987654324",
    orderId: "ORD-1004",
    subscriptionId: null,
    kitchen: "Maa Ki Rasoi",
    type: "Meal Order",
    description: "Lunch - North Indian Thali",
    date: "2026-12-08",
    amount: 180,
    method: "COD",
    provider: "Cash on Delivery",
    status: "Success",
    paymentType: "Cash",
    transactionRef: "COD202612081234",
    refundAmount: 0,
    refundDate: null,
  },
  {
    id: "TXN987654325",
    orderId: "ORD-1005",
    subscriptionId: null,
    kitchen: "Healthy Tiffin Hub",
    type: "Meal Order",
    description: "Dinner - Protein Meal",
    date: "2026-12-10",
    amount: 220,
    method: "UPI",
    provider: "Google Pay",
    status: "Failed",
    paymentType: "Online",
    transactionRef: "UPI202612101234",
    refundAmount: 0,
    refundDate: null,
  },
  {
    id: "TXN987654326",
    orderId: "ORD-1006",
    subscriptionId: "SUB-1002",
    kitchen: "Healthy Tiffin Hub",
    type: "Subscription",
    description: "Weekly Meal Subscription",
    date: "2026-11-10",
    amount: 850,
    method: "Card",
    provider: "Mastercard",
    status: "Success",
    paymentType: "Online",
    transactionRef: "CARD202611101234",
    refundAmount: 0,
    refundDate: null,
  },
  {
    id: "TXN987654327",
    orderId: "ORD-1007",
    subscriptionId: null,
    kitchen: "Ghar Ka Khana",
    type: "Meal Order",
    description: "Cancelled Dinner Order",
    date: "2026-11-15",
    amount: 150,
    method: "UPI",
    provider: "PhonePe",
    status: "Refunded",
    paymentType: "Online",
    transactionRef: "UPI202611151234",
    refundAmount: 150,
    refundDate: "2026-11-16",
  },
];

const formatPrice = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusStyles = {
  Success: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Failed: "bg-red-100 text-red-700",
  Refunded: "bg-blue-100 text-blue-700",
};

export default function PaymentHistory() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState(null);

  const stats = useMemo(() => {
    const successful = payments.filter(
      (p) => p.status === "Success"
    );

    const pending = payments.filter(
      (p) => p.status === "Pending"
    );

    const failed = payments.filter(
      (p) => p.status === "Failed"
    );

    const refunded = payments.filter(
      (p) => p.status === "Refunded"
    );

    return {
      total: payments.length,
      paid: successful.reduce((sum, p) => sum + p.amount, 0),
      pending: pending.reduce((sum, p) => sum + p.amount, 0),
      refunded: refunded.reduce(
        (sum, p) => sum + p.refundAmount,
        0
      ),
      failed: failed.length,
    };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        payment.id.toLowerCase().includes(searchText) ||
        payment.kitchen.toLowerCase().includes(searchText) ||
        payment.orderId.toLowerCase().includes(searchText) ||
        payment.description.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || payment.method === methodFilter;

      const matchesType =
        typeFilter === "All" || payment.type === typeFilter;

      const paymentDate = new Date(payment.date + "T00:00:00");
      const now = new Date("2026-12-21T00:00:00");

      let matchesDate = true;

      if (dateFilter === "7 Days") {
        const previous = new Date(now);
        previous.setDate(previous.getDate() - 7);
        matchesDate = paymentDate >= previous && paymentDate <= now;
      }

      if (dateFilter === "30 Days") {
        const previous = new Date(now);
        previous.setDate(previous.getDate() - 30);
        matchesDate = paymentDate >= previous && paymentDate <= now;
      }

      if (dateFilter === "This Month") {
        matchesDate =
          paymentDate.getMonth() === now.getMonth() &&
          paymentDate.getFullYear() === now.getFullYear();
      }

      return (
        matchesSearch &&
        matchesStatus &&
        matchesMethod &&
        matchesType &&
        matchesDate
      );
    });
  }, [
    payments,
    search,
    statusFilter,
    methodFilter,
    typeFilter,
    dateFilter,
  ]);

  const downloadCSV = () => {
    const headers = [
      "Transaction ID",
      "Order ID",
      "Kitchen",
      "Description",
      "Date",
      "Amount",
      "Payment Method",
      "Type",
      "Status",
    ];

    const rows = filteredPayments.map((p) => [
      p.id,
      p.orderId,
      p.kitchen,
      p.description,
      p.date,
      p.amount,
      p.method,
      p.type,
      p.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tiffinbox-payment-history.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const downloadReceipt = (payment) => {
    const receipt = `
TIFFINBOX - PAYMENT RECEIPT

Transaction ID: ${payment.id}
Order ID: ${payment.orderId}
Kitchen: ${payment.kitchen}
Description: ${payment.description}
Date: ${formatDate(payment.date)}

Amount: ${formatPrice(payment.amount)}
Payment Method: ${payment.method}
Provider: ${payment.provider}
Payment Status: ${payment.status}
Transaction Reference: ${payment.transactionRef}

${payment.status === "Refunded"
  ? `Refund Amount: ${formatPrice(payment.refundAmount)}`
  : ""}

Thank you for using TiffinBox!
    `;

    const blob = new Blob([receipt], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `receipt-${payment.id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const retryPayment = (payment) => {
    console.log("Retry Payment Request:", {
      transactionId: payment.id,
      orderId: payment.orderId,
      amount: payment.amount,
    });

    alert(
      "Payment retry request logged. Connect your payment gateway to process this transaction."
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Payment History
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Track all your payments, transactions and refunds in one place.
            </p>
          </div>

          <button
            onClick={downloadCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <Download size={17} />
            Export History
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Transactions",
              value: stats.total,
              icon: Receipt,
              color: "bg-blue-50 text-blue-600",
            },
            {
              title: "Successful Payments",
              value: formatPrice(stats.paid),
              icon: CheckCircle2,
              color: "bg-green-50 text-green-600",
            },
            {
              title: "Pending Payments",
              value: formatPrice(stats.pending),
              icon: Clock,
              color: "bg-yellow-50 text-yellow-600",
            },
            {
              title: "Total Refunds",
              value: formatPrice(stats.refunded),
              icon: RefreshCw,
              color: "bg-purple-50 text-purple-600",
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

        {/* Payment Summary */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <Wallet size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  Successfully Paid
                </p>
                <h3 className="text-xl font-bold text-gray-900">
                  {formatPrice(stats.paid)}
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Total amount from successful transactions.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <XCircle size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  Failed Transactions
                </p>
                <h3 className="text-xl font-bold text-gray-900">
                  {stats.failed}
                </h3>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Transactions that were unsuccessful.
            </p>
          </div>
        </div>

        {/* Payment Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-5">
            <h2 className="text-lg font-bold text-gray-900">
              All Transactions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Complete payment records for your meal orders and subscriptions.
            </p>

            {/* Filters */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-1">
                <Search
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search transactions..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Statuses</option>
                <option value="Success">Success</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
                <option value="Refunded">Refunded</option>
              </select>

              <select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Methods</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="COD">COD</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Types</option>
                <option value="Subscription">Subscription</option>
                <option value="Meal Order">Meal Order</option>
              </select>

              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Time</option>
                <option value="7 Days">Last 7 Days</option>
                <option value="30 Days">Last 30 Days</option>
                <option value="This Month">This Month</option>
              </select>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Transaction</th>
                  <th className="px-5 py-4 font-semibold">Kitchen / Order</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Method</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-900">
                        {payment.id}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {payment.type}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">
                        {payment.kitchen}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {payment.orderId}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {formatDate(payment.date)}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-700">
                        {payment.method}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {payment.provider}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-bold text-gray-900">
                      {formatPrice(payment.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[payment.status]}`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setSelectedPayment(payment)}
                          title="View Details"
                          className="rounded-lg border p-2 text-gray-600 hover:bg-gray-100"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          onClick={() => downloadReceipt(payment)}
                          title="Download Receipt"
                          className="rounded-lg border p-2 text-orange-600 hover:bg-orange-50"
                        >
                          <Download size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 p-4 md:hidden">
            {filteredPayments.map((payment) => (
              <div
                key={payment.id}
                className="rounded-xl border border-gray-200 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      {payment.kitchen}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {payment.id}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[payment.status]}`}
                  >
                    {payment.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">
                      Amount
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      {formatPrice(payment.amount)}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      Date
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {formatDate(payment.date)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2 border-t pt-3">
                  <button
                    onClick={() => setSelectedPayment(payment)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border py-2 text-sm font-semibold"
                  >
                    <Eye size={15} />
                    Details
                  </button>

                  <button
                    onClick={() => downloadReceipt(payment)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-50 py-2 text-sm font-semibold text-orange-700"
                  >
                    <Download size={15} />
                    Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredPayments.length === 0 && (
            <div className="py-14 text-center">
              <Receipt
                size={45}
                className="mx-auto text-gray-300"
              />
              <h3 className="mt-3 font-semibold text-gray-800">
                No transactions found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your filters or search.
              </p>
            </div>
          )}

          <div className="border-t border-gray-100 px-5 py-4">
            <p className="text-xs text-gray-500">
              Showing {filteredPayments.length} of {payments.length} transactions
            </p>
          </div>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 md:p-6">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Transaction Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedPayment.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="p-5">
              <div className="rounded-2xl bg-gray-50 p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
                  {selectedPayment.status === "Success" ? (
                    <CheckCircle2 size={30} className="text-green-600" />
                  ) : selectedPayment.status === "Pending" ? (
                    <Clock size={30} className="text-yellow-600" />
                  ) : selectedPayment.status === "Refunded" ? (
                    <RefreshCw size={30} className="text-blue-600" />
                  ) : (
                    <XCircle size={30} className="text-red-600" />
                  )}
                </div>

                <p className="mt-4 text-sm text-gray-500">
                  Transaction Amount
                </p>

                <h2 className="mt-1 text-3xl font-bold text-gray-900">
                  {formatPrice(selectedPayment.amount)}
                </h2>

                <span
                  className={`mt-3 inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${statusStyles[selectedPayment.status]}`}
                >
                  {selectedPayment.status}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <h3 className="font-bold text-gray-900">
                  Payment Information
                </h3>

                {[
                  ["Transaction ID", selectedPayment.id],
                  ["Order ID", selectedPayment.orderId],
                  ["Kitchen", selectedPayment.kitchen],
                  ["Description", selectedPayment.description],
                  ["Payment Type", selectedPayment.type],
                  ["Payment Date", formatDate(selectedPayment.date)],
                  ["Payment Method", selectedPayment.method],
                  ["Payment Provider", selectedPayment.provider],
                  ["Transaction Reference", selectedPayment.transactionRef],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row"
                  >
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="break-all text-sm font-semibold text-gray-800 sm:max-w-[60%] sm:text-right">
                      {value}
                    </p>
                  </div>
                ))}

                {selectedPayment.subscriptionId && (
                  <div className="flex justify-between gap-3 border-b border-gray-100 pb-3">
                    <p className="text-sm text-gray-500">
                      Subscription ID
                    </p>
                    <p className="text-sm font-semibold">
                      {selectedPayment.subscriptionId}
                    </p>
                  </div>
                )}

                {selectedPayment.status === "Refunded" && (
                  <>
                    <div className="flex justify-between gap-3">
                      <p className="text-sm text-gray-500">
                        Refund Amount
                      </p>
                      <p className="text-sm font-bold text-blue-600">
                        {formatPrice(selectedPayment.refundAmount)}
                      </p>
                    </div>

                    <div className="flex justify-between gap-3">
                      <p className="text-sm text-gray-500">
                        Refund Date
                      </p>
                      <p className="text-sm font-semibold">
                        {formatDate(selectedPayment.refundDate)}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => downloadReceipt(selectedPayment)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-700"
                >
                  <Download size={17} />
                  Download Receipt
                </button>

                {selectedPayment.status === "Failed" && (
                  <button
                    onClick={() => retryPayment(selectedPayment)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-orange-200 px-4 py-3 text-sm font-semibold text-orange-600 hover:bg-orange-50"
                  >
                    <RefreshCw size={17} />
                    Retry Payment
                  </button>
                )}
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="mt-3 w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
