
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Download,
  IndianRupee,
  Package,
  ShoppingBag,
  Store,
  Users,
  Utensils,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", revenue: 85000, orders: 420, customers: 180 },
  { month: "Feb", revenue: 92000, orders: 465, customers: 205 },
  { month: "Mar", revenue: 105000, orders: 510, customers: 230 },
  { month: "Apr", revenue: 98000, orders: 490, customers: 218 },
  { month: "May", revenue: 118000, orders: 570, customers: 260 },
  { month: "Jun", revenue: 125000, orders: 610, customers: 285 },
  { month: "Jul", revenue: 132000, orders: 645, customers: 310 },
  { month: "Aug", revenue: 145000, orders: 690, customers: 335 },
  { month: "Sep", revenue: 138000, orders: 670, customers: 325 },
  { month: "Oct", revenue: 158000, orders: 740, customers: 365 },
  { month: "Nov", revenue: 172000, orders: 810, customers: 390 },
  { month: "Dec", revenue: 190000, orders: 890, customers: 430 },
];

const kitchens = [
  { id: "KIT001", name: "Homely Kitchen", owner: "Rahul Sharma", orders: 485, revenue: 82500, rating: 4.8 },
  { id: "KIT002", name: "Healthy Tiffins", owner: "Priya Verma", orders: 420, revenue: 71800, rating: 4.7 },
  { id: "KIT003", name: "Daily Dabba", owner: "Amit Patel", orders: 365, revenue: 62400, rating: 4.6 },
  { id: "KIT006", name: "Maa Ki Rasoi", owner: "Pooja Jain", orders: 310, revenue: 55800, rating: 4.9 },
  { id: "KIT005", name: "Fresh Meal Box", owner: "Karan Mehta", orders: 275, revenue: 48900, rating: 4.5 },
];

const popularFoods = [
  { name: "Regular Veg Thali", category: "Thali", orders: 820, revenue: 65600 },
  { name: "Paneer Butter Masala", category: "Main Course", orders: 640, revenue: 57600 },
  { name: "Dal Tadka Combo", category: "Combo", orders: 590, revenue: 35400 },
  { name: "Special Lunch Box", category: "Lunch", orders: 510, revenue: 51000 },
  { name: "Mini Veg Thali", category: "Thali", orders: 430, revenue: 25800 },
];

const orderStatuses = [
  { name: "Delivered", count: 4280, color: "bg-green-500" },
  { name: "Preparing", count: 620, color: "bg-amber-400" },
  { name: "Out for Delivery", count: 390, color: "bg-blue-500" },
  { name: "Cancelled", count: 210, color: "bg-red-500" },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function StatCard({ title, value, change, icon: Icon, positive = true, subtitle }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="rounded-xl bg-green-50 p-3 text-green-700">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-gray-900">{value}</h3>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 font-semibold ${
            positive
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
        <span className="text-gray-400">{subtitle}</span>
      </div>
    </div>
  );
}

function BarChart({ data, dataKey, color = "bg-green-600", formatter }) {
  const maxValue = Math.max(...data.map((item) => item[dataKey]), 1);

  return (
    <div className="flex h-64 items-end gap-2 sm:gap-4">
      {data.map((item) => {
        const height = Math.max((item[dataKey] / maxValue) * 100, 3);

        return (
          <div
            key={item.month}
            className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="relative flex h-full w-full items-end justify-center">
              <div
                className={`w-full max-w-12 rounded-t-lg ${color} transition-all duration-300 group-hover:opacity-80`}
                style={{ height: `${height}%` }}
                title={`${item.month}: ${formatter ? formatter(item[dataKey]) : item[dataKey]}`}
              />
            </div>
            <span className="text-xs text-gray-400">{item.month}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function ReportsAnalytics() {
  const [period, setPeriod] = useState("12");
  const [activeTab, setActiveTab] = useState("revenue");

  const filteredData = useMemo(() => {
    return monthlyData.slice(-Number(period));
  }, [period]);

  const totals = useMemo(() => {
    return filteredData.reduce(
      (acc, item) => ({
        revenue: acc.revenue + item.revenue,
        orders: acc.orders + item.orders,
        customers: acc.customers + item.customers,
      }),
      { revenue: 0, orders: 0, customers: 0 }
    );
  }, [filteredData]);

  const totalStatusOrders = orderStatuses.reduce(
    (sum, item) => sum + item.count,
    0
  );

  const exportCSV = () => {
    const headers = ["Month", "Revenue", "Orders", "Customers"];
    const rows = filteredData.map((item) => [
      item.month,
      item.revenue,
      item.orders,
      item.customers,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tiffinbox-analytics-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const chartData =
    activeTab === "revenue"
      ? filteredData
      : filteredData;

  const chartKey =
    activeTab === "revenue"
      ? "revenue"
      : activeTab === "orders"
        ? "orders"
        : "customers";

  const chartColor =
    activeTab === "revenue"
      ? "bg-green-600"
      : activeTab === "orders"
        ? "bg-blue-600"
        : "bg-purple-600";

  const chartFormatter =
    activeTab === "revenue"
      ? formatCurrency
      : (value) => value.toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Admin</span>
              <span>/</span>
              <span className="text-green-700">Reports & Analytics</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Reports & Analytics
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Track your platform's performance and business growth.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800"
          >
            <Download size={18} />
            Export Report
          </button>
        </div>

        {/* Period Filter */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <CalendarDays className="text-green-700" size={20} />
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Analytics Overview
              </p>
              <p className="text-xs text-gray-400">
                Select a period to view performance
              </p>
            </div>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
          </select>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(totals.revenue)}
            change="+18.6%"
            icon={IndianRupee}
            subtitle="vs previous period"
          />
          <StatCard
            title="Total Orders"
            value={totals.orders.toLocaleString("en-IN")}
            change="+12.4%"
            icon={ShoppingBag}
            subtitle="vs previous period"
          />
          <StatCard
            title="Total Customers"
            value={totals.customers.toLocaleString("en-IN")}
            change="+15.2%"
            icon={Users}
            subtitle="vs previous period"
          />
          <StatCard
            title="Active Kitchens"
            value="48"
            change="+8.3%"
            icon={Store}
            subtitle="vs previous period"
          />
        </div>

        {/* Revenue / Orders Chart */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Performance Trends
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Monthly platform performance
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "Revenue", value: "revenue" },
                { label: "Orders", value: "orders" },
                { label: "Customers", value: "customers" },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    activeTab === tab.value
                      ? "bg-green-700 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-5">
              <p className="text-2xl font-bold text-gray-900">
                {activeTab === "revenue"
                  ? formatCurrency(totals.revenue)
                  : activeTab === "orders"
                    ? totals.orders.toLocaleString("en-IN")
                    : totals.customers.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Total for selected period
              </p>
            </div>

            <BarChart
              data={chartData}
              dataKey={chartKey}
              color={chartColor}
              formatter={chartFormatter}
            />
          </div>
        </div>

        {/* Order Status + Platform Summary */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-gray-900">
              Order Status Breakdown
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Distribution of platform orders
            </p>

            <div className="mt-6 space-y-5">
              {orderStatuses.map((status) => {
                const percentage = (
                  (status.count / totalStatusOrders) *
                  100
                ).toFixed(1);

                return (
                  <div key={status.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${status.color}`} />
                        <span className="text-sm font-medium text-gray-700">
                          {status.name}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">
                        {status.count.toLocaleString("en-IN")} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full ${status.color}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-gray-900">
              Platform Summary
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Key operational metrics
            </p>

            <div className="mt-5 divide-y divide-gray-100">
              {[
                {
                  label: "Total registered users",
                  value: "2,850",
                  icon: Users,
                },
                {
                  label: "Registered kitchens",
                  value: "64",
                  icon: Store,
                },
                {
                  label: "Active subscriptions",
                  value: "1,240",
                  icon: Activity,
                },
                {
                  label: "Food items listed",
                  value: "1,560",
                  icon: Utensils,
                },
                {
                  label: "Average order value",
                  value: "₹285",
                  icon: IndianRupee,
                },
                {
                  label: "Total food orders",
                  value: "5,500",
                  icon: Package,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-green-50 p-2 text-green-700">
                        <Icon size={18} />
                      </div>
                      <span className="text-sm text-gray-600">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Kitchens */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Top Performing Kitchens
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Kitchens ranked by order volume
              </p>
            </div>
            <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              Top 5 Kitchens
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Kitchen</th>
                  <th className="px-6 py-4 font-semibold">Owner</th>
                  <th className="px-6 py-4 font-semibold">Orders</th>
                  <th className="px-6 py-4 font-semibold">Revenue</th>
                  <th className="px-6 py-4 font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {kitchens.map((kitchen, index) => (
                  <tr key={kitchen.id} className="transition hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 text-xs font-bold text-green-700">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {kitchen.name}
                          </p>
                          <p className="text-xs text-gray-400">{kitchen.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {kitchen.owner}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {kitchen.orders}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {formatCurrency(kitchen.revenue)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
                        ★ {kitchen.rating}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popular Food Items */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="p-5 sm:p-6">
            <h2 className="text-lg font-bold text-gray-900">
              Most Popular Food Items
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Best-selling food items across all kitchens
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Food Item</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Orders</th>
                  <th className="px-6 py-4 font-semibold">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {popularFoods.map((food, index) => (
                  <tr key={food.name} className="transition hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-xs font-bold text-orange-600">
                          {index + 1}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          {food.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {food.category}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {food.orders.toLocaleString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {formatCurrency(food.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="pb-4 text-center text-xs text-gray-400">
          Reports are currently generated from demonstration data. Connect your
          backend to display live platform analytics.
        </p>
      </div>
    </div>
  );
}