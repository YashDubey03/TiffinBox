
import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  Clock,
  IndianRupee,
  Download,
  Search,
  ArrowUpRight,
  CreditCard,
  Building2,
  CheckCircle,
  X,
  Banknote,
} from "lucide-react";

// Initial transaction data
const initialTransactions = [
  {
    id: "TXN1001",
    customer: "Rahul Sharma",
    orderId: "ORD1024",
    description: "Monthly Meal Subscription",
    date: "2026-12-15",
    amount: 4500,
    fee: 90,
    net: 4410,
    status: "Completed",
    method: "UPI",
  },
  {
    id: "TXN1002",
    customer: "Priya Singh",
    orderId: "ORD1025",
    description: "Daily Meal Order",
    date: "2026-12-15",
    amount: 250,
    fee: 5,
    net: 245,
    status: "Pending",
    method: "Online",
  },
  {
    id: "TXN1003",
    customer: "Aman Patel",
    orderId: "ORD1026",
    description: "Weekly Meal Plan",
    date: "2026-12-14",
    amount: 1800,
    fee: 36,
    net: 1764,
    status: "Completed",
    method: "UPI",
  },
  {
    id: "TXN1004",
    customer: "Sneha Verma",
    orderId: "ORD1027",
    description: "Daily Meal Order",
    date: "2026-12-14",
    amount: 350,
    fee: 7,
    net: 343,
    status: "Failed",
    method: "Card",
  },
  {
    id: "TXN1005",
    customer: "Karan Mehta",
    orderId: "ORD1028",
    description: "Monthly Subscription",
    date: "2026-12-13",
    amount: 5000,
    fee: 100,
    net: 4900,
    status: "Completed",
    method: "UPI",
  },
  {
    id: "TXN1006",
    customer: "Anjali Rao",
    orderId: "ORD1029",
    description: "Daily Meal Order",
    date: "2026-12-12",
    amount: 300,
    fee: 6,
    net: 294,
    status: "Pending",
    method: "COD",
  },
];

// Payout history
const payouts = [
  {
    id: "PAY1001",
    date: "2026-12-12",
    amount: 12500,
    bank: "HDFC Bank",
    status: "Completed",
  },
  {
    id: "PAY1002",
    date: "2026-12-09",
    amount: 8500,
    bank: "HDFC Bank",
    status: "Completed",
  },
  {
    id: "PAY1003",
    date: "2026-12-15",
    amount: 6200,
    bank: "HDFC Bank",
    status: "Processing",
  },
];

// Currency formatter
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// Status styles
const statusStyles = {
  Completed: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-700",
  Processing: "bg-blue-50 text-blue-700",
};

// Chart data
const chartData = {
  Weekly: [
    { day: "Mon", value: 4200 },
    { day: "Tue", value: 5800 },
    { day: "Wed", value: 3900 },
    { day: "Thu", value: 7200 },
    { day: "Fri", value: 6100 },
    { day: "Sat", value: 9500 },
    { day: "Sun", value: 8200 },
  ],
  Monthly: [
    { day: "W1", value: 18000 },
    { day: "W2", value: 24000 },
    { day: "W3", value: 19500 },
    { day: "W4", value: 32000 },
  ],
  Yearly: [
    { day: "Jan", value: 45000 },
    { day: "Feb", value: 52000 },
    { day: "Mar", value: 48000 },
    { day: "Apr", value: 65000 },
    { day: "May", value: 58000 },
    { day: "Jun", value: 72000 },
    { day: "Jul", value: 68000 },
    { day: "Aug", value: 85000 },
    { day: "Sep", value: 78000 },
    { day: "Oct", value: 92000 },
    { day: "Nov", value: 88000 },
    { day: "Dec", value: 105000 },
  ],
};

// Statistics card
function StatCard({ title, amount, subtitle, icon: Icon, color, change }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h2 className="mt-3 text-2xl font-bold text-slate-800">
            {formatCurrency(amount)}
          </h2>

          <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      {change && (
        <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-green-600">
          <TrendingUp size={14} />
          {change}
        </div>
      )}
    </div>
  );
}

export default function Earnings() {
  const [transactions] = useState(initialTransactions);
  const [period, setPeriod] = useState("Weekly");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Transactions");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Calculate statistics
  const stats = useMemo(() => {
    const completed = transactions.filter(
      (t) => t.status === "Completed"
    );

    const pending = transactions.filter(
      (t) => t.status === "Pending"
    );

    return {
      total: completed.reduce((sum, t) => sum + t.net, 0),
      pending: pending.reduce((sum, t) => sum + t.net, 0),
      gross: completed.reduce((sum, t) => sum + t.amount, 0),
      fees: completed.reduce((sum, t) => sum + t.fee, 0),
    };
  }, [transactions]);

  // Filter transactions
  const filteredTransactions = transactions.filter((t) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      t.id.toLowerCase().includes(searchValue) ||
      t.customer.toLowerCase().includes(searchValue) ||
      t.orderId.toLowerCase().includes(searchValue);

    return (
      matchesSearch &&
      (statusFilter === "All" || t.status === statusFilter)
    );
  });

  // Chart maximum value
  const maxValue = Math.max(
    ...chartData[period].map((d) => d.value)
  );

  // Export CSV
  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Customer",
      "Order ID",
      "Date",
      "Gross Amount",
      "Platform Fee",
      "Net Earnings",
      "Payment Method",
      "Status",
    ];

    const rows = filteredTransactions.map((t) => [
      t.id,
      t.customer,
      t.orderId,
      t.date,
      t.amount,
      t.fee,
      t.net,
      t.method,
      t.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tiffinbox-earnings.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // Demo payout action
  const handleRequestPayout = () => {
    alert("Payout request submitted (demo only).");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Earnings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track your kitchen revenue, payouts and transactions.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#153D2B] px-4 py-3 text-sm font-semibold text-white hover:bg-green-900"
          >
            <Download size={17} />
            Export Report
          </button>
        </div>

        {/* Main Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Earnings"
            amount={stats.total}
            subtitle="Net completed transactions"
            icon={Wallet}
            color="bg-green-50 text-green-700"
            change="+12.5% this month"
          />

          <StatCard
            title="Available Balance"
            amount={stats.total}
            subtitle="Demo available balance"
            icon={IndianRupee}
            color="bg-blue-50 text-blue-700"
          />

          <StatCard
            title="Pending Payments"
            amount={stats.pending}
            subtitle="Awaiting payment confirmation"
            icon={Clock}
            color="bg-amber-50 text-amber-700"
          />

          <StatCard
            title="Platform Fees"
            amount={stats.fees}
            subtitle="Fees on completed transactions"
            icon={CreditCard}
            color="bg-purple-50 text-purple-700"
          />
        </div>

        {/* Payout Section */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-2xl bg-[#153D2B] p-6 text-white lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-100">
                  Available for payout
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  {formatCurrency(stats.total)}
                </h2>

                <p className="mt-2 text-sm text-green-100">
                  Based on completed demo transactions
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4">
                <Banknote size={30} />
              </div>
            </div>

            <button
              onClick={handleRequestPayout}
              className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-bold text-green-900 hover:bg-green-50"
            >
              Request Payout
              <ArrowUpRight className="ml-2 inline" size={16} />
            </button>
          </div>

          {/* Bank Details */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Building2 size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Bank Account
                </h3>

                <p className="text-xs text-slate-400">
                  Payout destination
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <p className="text-xs text-slate-400">Bank Name</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  HDFC Bank
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Account Number</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  XXXX XXXX 4589
                </p>
              </div>

              <p className="flex items-center gap-2 text-xs text-green-600">
                <CheckCircle size={14} />
                Verified Account
              </p>
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                Revenue Overview
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Revenue performance over time (demo data)
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-green-600"
            >
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Yearly">Yearly</option>
            </select>
          </div>

          <div className="mt-8 flex h-64 items-end justify-between gap-2 sm:gap-5">
            {chartData[period].map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex h-full w-full items-end">
                  <div
                    title={formatCurrency(item.value)}
                    className="w-full rounded-t-lg bg-green-600 transition-all hover:bg-green-800"
                    style={{
                      height: `${(item.value / maxValue) * 90}%`,
                    }}
                  />
                </div>

                <span className="text-xs text-slate-500">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs and Tables */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex gap-6 border-b border-slate-100 px-5">
            {["Transactions", "Payout History"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-2 py-4 text-sm font-semibold ${
                  activeTab === tab
                    ? "border-green-700 text-green-800"
                    : "border-transparent text-slate-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Transactions */}
          {activeTab === "Transactions" && (
            <>
              <div className="flex flex-col gap-3 p-5 lg:flex-row">
                <div className="relative flex-1">
                  <Search
                    size={18}
                    className="absolute left-3 top-3 text-slate-400"
                  />

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search transaction, customer or order..."
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
                >
                  <option value="All">All Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      {[
                        "Transaction",
                        "Customer",
                        "Order ID",
                        "Date",
                        "Gross Amount",
                        "Platform Fee",
                        "Net Earnings",
                        "Status",
                        "Action",
                      ].map((heading) => (
                        <th
                          key={heading}
                          className="whitespace-nowrap px-5 py-4 font-semibold"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredTransactions.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50">
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-green-800">
                          {t.id}
                        </td>

                        <td className="px-5 py-4 font-medium text-slate-700">
                          {t.customer}
                        </td>

                        <td className="px-5 py-4 text-slate-500">
                          {t.orderId}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                          {t.date}
                        </td>

                        <td className="px-5 py-4">
                          {formatCurrency(t.amount)}
                        </td>

                        <td className="px-5 py-4 text-red-500">
                          -{formatCurrency(t.fee)}
                        </td>

                        <td className="px-5 py-4 font-semibold text-slate-800">
                          {formatCurrency(t.net)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[t.status]
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <button
                            onClick={() => setSelectedTransaction(t)}
                            className="rounded-lg p-2 text-green-700 hover:bg-green-50"
                            aria-label={`View ${t.id} details`}
                          >
                            <ArrowUpRight size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredTransactions.length === 0 && (
                      <tr>
                        <td
                          colSpan={9}
                          className="py-10 text-center text-slate-400"
                        >
                          No transactions found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* Payout History */}
          {activeTab === "Payout History" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Payout ID</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Bank</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {payouts.map((p) => (
                    <tr key={p.id}>
                      <td className="px-5 py-4 font-semibold text-green-800">
                        {p.id}
                      </td>

                      <td className="px-5 py-4">{p.date}</td>

                      <td className="px-5 py-4">{p.bank}</td>

                      <td className="px-5 py-4 font-semibold">
                        {formatCurrency(p.amount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[p.status]
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Transaction Details Modal */}
        {selectedTransaction && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={() => setSelectedTransaction(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">
                  Transaction Details
                </h2>

                <button
                  onClick={() => setSelectedTransaction(null)}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs text-slate-400">
                    Transaction ID
                  </p>
                  <p className="font-semibold">
                    {selectedTransaction.id}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Customer</p>
                  <p className="font-semibold">
                    {selectedTransaction.customer}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Description</p>
                  <p className="font-semibold">
                    {selectedTransaction.description}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Payment Method
                  </p>
                  <p className="font-semibold">
                    {selectedTransaction.method}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex justify-between">
                    <span>Gross Amount</span>
                    <span>
                      {formatCurrency(selectedTransaction.amount)}
                    </span>
                  </div>

                  <div className="mt-2 flex justify-between text-red-500">
                    <span>Platform Fee</span>
                    <span>
                      -{formatCurrency(selectedTransaction.fee)}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between border-t pt-3 font-bold">
                    <span>Net Earnings</span>

                    <span className="text-green-700">
                      {formatCurrency(selectedTransaction.net)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedTransaction(null)}
                className="mt-6 w-full rounded-xl bg-[#153D2B] py-3 font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
