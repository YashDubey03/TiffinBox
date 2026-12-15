
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  IndianRupee,
  TrendingUp,
  Clock,
  CheckCircle,
  Store,
  Settings,
  X,
  RotateCcw,
  Wallet,
} from "lucide-react";

const initialCommissions = [
  {
    id: "COM001",
    orderId: "ORD001",
    kitchenId: "KIT001",
    kitchen: "Homely Kitchen",
    owner: "Rahul Sharma",
    customer: "Aarav Sharma",
    orderAmount: 450,
    commissionRate: 10,
    commissionAmount: 45,
    kitchenEarning: 405,
    payoutStatus: "Paid",
    date: "2026-12-14",
  },
  {
    id: "COM002",
    orderId: "ORD002",
    kitchenId: "KIT002",
    kitchen: "Healthy Tiffins",
    owner: "Priya Verma",
    customer: "Priya Singh",
    orderAmount: 320,
    commissionRate: 12,
    commissionAmount: 38.4,
    kitchenEarning: 281.6,
    payoutStatus: "Pending",
    date: "2026-12-14",
  },
  {
    id: "COM003",
    orderId: "ORD003",
    kitchenId: "KIT003",
    kitchen: "Daily Dabba",
    owner: "Amit Patel",
    customer: "Rahul Gupta",
    orderAmount: 650,
    commissionRate: 10,
    commissionAmount: 65,
    kitchenEarning: 585,
    payoutStatus: "Paid",
    date: "2026-12-13",
  },
  {
    id: "COM004",
    orderId: "ORD004",
    kitchenId: "KIT006",
    kitchen: "Maa Ki Rasoi",
    owner: "Pooja Jain",
    customer: "Neha Jain",
    orderAmount: 280,
    commissionRate: 8,
    commissionAmount: 22.4,
    kitchenEarning: 257.6,
    payoutStatus: "Pending",
    date: "2026-12-13",
  },
  {
    id: "COM005",
    orderId: "ORD005",
    kitchenId: "KIT005",
    kitchen: "Fresh Meal Box",
    owner: "Karan Mehta",
    customer: "Karan Mehta",
    orderAmount: 780,
    commissionRate: 15,
    commissionAmount: 117,
    kitchenEarning: 663,
    payoutStatus: "Pending",
    date: "2026-12-12",
  },
  {
    id: "COM006",
    orderId: "ORD006",
    kitchenId: "KIT004",
    kitchen: "Spice Junction",
    owner: "Neha Singh",
    customer: "Pooja Verma",
    orderAmount: 350,
    commissionRate: 10,
    commissionAmount: 35,
    kitchenEarning: 315,
    payoutStatus: "Paid",
    date: "2026-12-12",
  },
  {
    id: "COM007",
    orderId: "ORD007",
    kitchenId: "KIT001",
    kitchen: "Homely Kitchen",
    owner: "Rahul Sharma",
    customer: "Ankit Patel",
    orderAmount: 490,
    commissionRate: 10,
    commissionAmount: 49,
    kitchenEarning: 441,
    payoutStatus: "Pending",
    date: "2026-12-11",
  },
  {
    id: "COM008",
    orderId: "ORD008",
    kitchenId: "KIT002",
    kitchen: "Healthy Tiffins",
    owner: "Priya Verma",
    customer: "Riya Sharma",
    orderAmount: 180,
    commissionRate: 12,
    commissionAmount: 21.6,
    kitchenEarning: 158.4,
    payoutStatus: "Paid",
    date: "2026-12-10",
  },
];

const currency = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function CommissionManagement() {
  const [commissions, setCommissions] = useState(initialCommissions);
  const [search, setSearch] = useState("");
  const [payoutFilter, setPayoutFilter] = useState("All");
  const [kitchenFilter, setKitchenFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCommission, setSelectedCommission] = useState(null);
  const [editingKitchen, setEditingKitchen] = useState(null);
  const [newRate, setNewRate] = useState("");
  const [confirmPayout, setConfirmPayout] = useState(null);

  const itemsPerPage = 6;

  const stats = {
    totalOrders: commissions.length,
    totalOrderValue: commissions.reduce(
      (sum, item) => sum + item.orderAmount,
      0
    ),
    totalCommission: commissions.reduce(
      (sum, item) => sum + item.commissionAmount,
      0
    ),
    paidCommission: commissions
      .filter((item) => item.payoutStatus === "Paid")
      .reduce((sum, item) => sum + item.commissionAmount, 0),
    pendingCommission: commissions
      .filter((item) => item.payoutStatus === "Pending")
      .reduce((sum, item) => sum + item.commissionAmount, 0),
    pendingPayout: commissions
      .filter((item) => item.payoutStatus === "Pending")
      .reduce((sum, item) => sum + item.kitchenEarning, 0),
  };

  const kitchens = useMemo(() => {
    return [...new Map(
      commissions.map((item) => [
        item.kitchenId,
        { id: item.kitchenId, name: item.kitchen },
      ])
    ).values()];
  }, [commissions]);

  const filteredCommissions = useMemo(() => {
    return commissions.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.orderId.toLowerCase().includes(query) ||
        item.kitchen.toLowerCase().includes(query) ||
        item.owner.toLowerCase().includes(query) ||
        item.customer.toLowerCase().includes(query);

      const matchesPayout =
        payoutFilter === "All" || item.payoutStatus === payoutFilter;

      const matchesKitchen =
        kitchenFilter === "All" || item.kitchenId === kitchenFilter;

      return matchesSearch && matchesPayout && matchesKitchen;
    });
  }, [commissions, search, payoutFilter, kitchenFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCommissions.length / itemsPerPage)
  );

  const paginatedCommissions = filteredCommissions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const markPayoutPaid = () => {
    if (!confirmPayout) return;

    setCommissions((previous) =>
      previous.map((item) =>
        item.id === confirmPayout.id
          ? { ...item, payoutStatus: "Paid" }
          : item
      )
    );

    setConfirmPayout(null);
  };

  const saveCommissionRate = () => {
    const rate = Number(newRate);

    if (!editingKitchen || !Number.isFinite(rate) || rate < 0 || rate > 100) {
      return;
    }

    setCommissions((previous) =>
      previous.map((item) => {
        if (item.kitchenId !== editingKitchen.id) return item;

        const commissionAmount =
          Math.round(item.orderAmount * rate) / 100;

        return {
          ...item,
          commissionRate: rate,
          commissionAmount,
          kitchenEarning: item.orderAmount - commissionAmount,
        };
      })
    );

    setEditingKitchen(null);
    setNewRate("");
  };

  const resetFilters = () => {
    setSearch("");
    setPayoutFilter("All");
    setKitchenFilter("All");
    setCurrentPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Commission ID",
      "Order ID",
      "Kitchen",
      "Owner",
      "Customer",
      "Order Amount",
      "Commission Rate",
      "Commission Amount",
      "Kitchen Earning",
      "Payout Status",
      "Date",
    ];

    const rows = filteredCommissions.map((item) => [
      item.id,
      item.orderId,
      item.kitchen,
      item.owner,
      item.customer,
      item.orderAmount,
      `${item.commissionRate}%`,
      item.commissionAmount,
      item.kitchenEarning,
      item.payoutStatus,
      item.date,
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
    link.download = "tiffinbox-commission-report.csv";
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
              Commission Management
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage platform commissions and kitchen payouts.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
          >
            <Download size={17} />
            Export Report
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Order Value"
            value={currency(stats.totalOrderValue)}
            icon={<IndianRupee size={22} />}
            color="bg-blue-100 text-blue-600"
          />
          <StatCard
            title="Total Commission"
            value={currency(stats.totalCommission)}
            icon={<TrendingUp size={22} />}
            color="bg-green-100 text-green-600"
          />
          <StatCard
            title="Paid Commission"
            value={currency(stats.paidCommission)}
            icon={<CheckCircle size={22} />}
            color="bg-emerald-100 text-emerald-600"
          />
          <StatCard
            title="Pending Commission"
            value={currency(stats.pendingCommission)}
            icon={<Clock size={22} />}
            color="bg-yellow-100 text-yellow-600"
          />
        </div>

        {/* Kitchen Payout Summary */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">
                Pending Kitchen Payouts
              </p>
              <h2 className="text-2xl font-bold text-gray-900">
                {currency(stats.pendingPayout)}
              </h2>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Total kitchen earnings from records marked as pending payout.
          </p>
        </div>

        {/* Kitchen Commission Rates */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Kitchen Commission Rates
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Set the commission percentage charged for each kitchen.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {kitchens.map((kitchen) => {
              const kitchenRecords = commissions.filter(
                (item) => item.kitchenId === kitchen.id
              );

              const rate = kitchenRecords[0]?.commissionRate ?? 0;

              return (
                <div
                  key={kitchen.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-green-100 p-2 text-green-700">
                      <Store size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-800">
                        {kitchen.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {kitchen.id} · {rate}% commission
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setEditingKitchen(kitchen);
                      setNewRate(String(rate));
                    }}
                    className="shrink-0 rounded-lg border border-gray-200 p-2 text-gray-600 hover:border-green-500 hover:bg-green-50 hover:text-green-600"
                    title="Edit commission rate"
                  >
                    <Settings size={17} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Search and Filters */}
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
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search commission, order, kitchen..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={payoutFilter}
              onChange={(e) => {
                setPayoutFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Payout Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>

            <select
              value={kitchenFilter}
              onChange={(e) => {
                setKitchenFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Kitchens</option>
              {kitchens.map((kitchen) => (
                <option key={kitchen.id} value={kitchen.id}>
                  {kitchen.name}
                </option>
              ))}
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

        {/* Commission Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Commission Transactions
            </h2>
            <span className="text-sm text-gray-500">
              {filteredCommissions.length} records found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Commission ID</th>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Kitchen</th>
                  <th className="px-5 py-4">Order Value</th>
                  <th className="px-5 py-4">Rate</th>
                  <th className="px-5 py-4">Commission</th>
                  <th className="px-5 py-4">Kitchen Earning</th>
                  <th className="px-5 py-4">Payout</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedCommissions.length > 0 ? (
                  paginatedCommissions.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-green-700">
                        {item.id}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {item.orderId}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {item.kitchen}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {item.kitchenId}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {currency(item.orderAmount)}
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {item.commissionRate}%
                      </td>

                      <td className="px-5 py-4 font-semibold text-green-700">
                        {currency(item.commissionAmount)}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-800">
                        {currency(item.kitchenEarning)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            item.payoutStatus === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {item.payoutStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => setSelectedCommission(item)}
                            title="View commission details"
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                          >
                            <Eye size={18} />
                          </button>

                          {item.payoutStatus === "Pending" && (
                            <button
                              onClick={() => setConfirmPayout(item)}
                              title="Mark payout as paid"
                              className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                            >
                              <CheckCircle size={18} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No commission records found.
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
              {filteredCommissions.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}{" "}
              to{" "}
              {Math.min(
                currentPage * itemsPerPage,
                filteredCommissions.length
              )}{" "}
              of {filteredCommissions.length} records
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

      {/* Commission Details Modal */}
      {selectedCommission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Commission Details
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedCommission.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedCommission(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <DetailRow label="Order ID" value={selectedCommission.orderId} />
              <DetailRow label="Kitchen" value={selectedCommission.kitchen} />
              <DetailRow label="Kitchen Owner" value={selectedCommission.owner} />
              <DetailRow label="Customer" value={selectedCommission.customer} />
              <DetailRow
                label="Order Amount"
                value={currency(selectedCommission.orderAmount)}
              />
              <DetailRow
                label="Commission Rate"
                value={`${selectedCommission.commissionRate}%`}
              />
              <DetailRow
                label="Platform Commission"
                value={currency(selectedCommission.commissionAmount)}
              />
              <DetailRow
                label="Kitchen Earning"
                value={currency(selectedCommission.kitchenEarning)}
              />
              <DetailRow
                label="Date"
                value={formatDate(selectedCommission.date)}
              />
              <DetailRow
                label="Payout Status"
                value={selectedCommission.payoutStatus}
              />

              <div className="rounded-xl bg-gray-50 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Order value</span>
                  <span className="font-medium">
                    {currency(selectedCommission.orderAmount)}
                  </span>
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-gray-500">
                    Platform commission ({selectedCommission.commissionRate}%)
                  </span>
                  <span className="font-medium text-green-700">
                    - {currency(selectedCommission.commissionAmount)}
                  </span>
                </div>
                <div className="mt-3 flex justify-between border-t pt-3 text-sm font-bold">
                  <span>Kitchen receives</span>
                  <span>{currency(selectedCommission.kitchenEarning)}</span>
                </div>
              </div>

              <div className="flex justify-end border-t pt-4">
                <button
                  onClick={() => setSelectedCommission(null)}
                  className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Commission Rate Modal */}
      {editingKitchen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Edit Commission Rate
              </h2>
              <button
                onClick={() => setEditingKitchen(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Set the commission percentage for {editingKitchen.name}.
            </p>

            <label className="mt-5 block text-sm font-medium text-gray-700">
              Commission Percentage
            </label>

            <div className="relative mt-2">
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={newRate}
                onChange={(e) => setNewRate(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 pr-10 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                %
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Enter a value between 0 and 100.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setEditingKitchen(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={saveCommissionRate}
                disabled={
                  newRate.trim() === "" ||
                  !Number.isFinite(Number(newRate)) ||
                  Number(newRate) < 0 ||
                  Number(newRate) > 100
                }
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payout Confirmation Modal */}
      {confirmPayout && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
              <Wallet size={24} />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Mark Payout as Paid?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Mark the kitchen earning of{" "}
              <strong>{currency(confirmPayout.kitchenEarning)}</strong> for{" "}
              <strong>{confirmPayout.kitchen}</strong> as paid?
            </p>

            <p className="mt-2 text-xs text-red-500">
              This is a demo action. No actual bank transfer will occur.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmPayout(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={markPayoutPaid}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Confirm Payment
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
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 break-words text-xl font-bold text-gray-900">
            {value}
          </h3>
        </div>
        <div className={`shrink-0 rounded-xl p-3 ${color}`}>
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
