
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  Store,
  ShoppingBag,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  ChefHat,
  ClipboardCheck,
  Utensils,
  Ticket,
  Truck,
  Eye,
  CalendarDays,
  Activity,
  IndianRupee,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Users",
    value: "12,845",
    change: "+12.8%",
    trend: "up",
    description: "Compared to last month",
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Cloud Kitchens",
    value: "248",
    change: "+8.4%",
    trend: "up",
    description: "Compared to last month",
    icon: Store,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    title: "Total Orders",
    value: "8,492",
    change: "+18.2%",
    trend: "up",
    description: "Compared to last month",
    icon: ShoppingBag,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    title: "Total Revenue",
    value: "₹8,45,250",
    change: "+15.6%",
    trend: "up",
    description: "Compared to last month",
    icon: Wallet,
    iconBg: "bg-green-50",
    iconColor: "text-green-700",
  },
];

const revenueData = {
  Weekly: [
    { label: "Mon", value: 35 },
    { label: "Tue", value: 55 },
    { label: "Wed", value: 42 },
    { label: "Thu", value: 75 },
    { label: "Fri", value: 60 },
    { label: "Sat", value: 90 },
    { label: "Sun", value: 70 },
  ],
  Monthly: [
    { label: "Week 1", value: 45 },
    { label: "Week 2", value: 65 },
    { label: "Week 3", value: 52 },
    { label: "Week 4", value: 90 },
  ],
  Yearly: [
    { label: "Jan", value: 35 },
    { label: "Feb", value: 48 },
    { label: "Mar", value: 55 },
    { label: "Apr", value: 42 },
    { label: "May", value: 70 },
    { label: "Jun", value: 60 },
    { label: "Jul", value: 82 },
    { label: "Aug", value: 68 },
    { label: "Sep", value: 75 },
    { label: "Oct", value: 88 },
    { label: "Nov", value: 72 },
    { label: "Dec", value: 95 },
  ],
};

const orders = [
  {
    id: "TBX-2026-1042",
    customer: "Rahul Sharma",
    kitchen: "Maa Ka Kitchen",
    date: "13 Dec 2026",
    amount: 349,
    status: "Delivered",
  },
  {
    id: "TBX-2026-1041",
    customer: "Priya Verma",
    kitchen: "Healthy Bites",
    date: "13 Dec 2026",
    amount: 529,
    status: "Preparing",
  },
  {
    id: "TBX-2026-1040",
    customer: "Aman Gupta",
    kitchen: "South Spice Kitchen",
    date: "13 Dec 2026",
    amount: 249,
    status: "Out for Delivery",
  },
  {
    id: "TBX-2026-1039",
    customer: "Neha Singh",
    kitchen: "Daily Dabba House",
    date: "12 Dec 2026",
    amount: 699,
    status: "Cancelled",
  },
  {
    id: "TBX-2026-1038",
    customer: "Arjun Patel",
    kitchen: "The Punjabi Tadka",
    date: "12 Dec 2026",
    amount: 399,
    status: "Delivered",
  },
];

const approvalRequests = [
  {
    id: 1,
    name: "Ghar Ka Swad",
    owner: "Vikas Verma",
    location: "Indore, MP",
    date: "12 Dec 2026",
    initials: "GS",
  },
  {
    id: 2,
    name: "Healthy Meal Corner",
    owner: "Ankit Sharma",
    location: "Bhopal, MP",
    date: "12 Dec 2026",
    initials: "HM",
  },
  {
    id: 3,
    name: "Maa Annapurna Kitchen",
    owner: "Ritika Jain",
    location: "Gwalior, MP",
    date: "11 Dec 2026",
    initials: "MA",
  },
];

const topKitchens = [
  {
    name: "Maa Ka Kitchen",
    orders: 1250,
    revenue: "₹1,25,000",
    rating: 4.9,
    initials: "MK",
  },
  {
    name: "Healthy Bites",
    orders: 980,
    revenue: "₹98,500",
    rating: 4.8,
    initials: "HB",
  },
  {
    name: "South Spice Kitchen",
    orders: 840,
    revenue: "₹82,400",
    rating: 4.7,
    initials: "SS",
  },
  {
    name: "Daily Dabba House",
    orders: 720,
    revenue: "₹74,200",
    rating: 4.6,
    initials: "DD",
  },
];

const activities = [
  {
    title: "New kitchen registration",
    description: "Ghar Ka Swad submitted an application.",
    time: "10 minutes ago",
    icon: Store,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "New customer registered",
    description: "A new customer joined TiffinBox.",
    time: "35 minutes ago",
    icon: Users,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Order completed",
    description: "Order TBX-2026-1042 was delivered.",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "bg-green-50 text-green-700",
  },
  {
    title: "New subscription",
    description: "A monthly meal plan was purchased.",
    time: "2 hours ago",
    icon: ClipboardCheck,
    color: "bg-orange-50 text-orange-600",
  },
];

const orderStatus = [
  { label: "Delivered", count: 5240, color: "bg-green-500", percent: 62 },
  { label: "Preparing", count: 1450, color: "bg-orange-400", percent: 17 },
  { label: "Out for Delivery", count: 1020, color: "bg-blue-500", percent: 12 },
  { label: "Cancelled", count: 782, color: "bg-red-400", percent: 9 },
];

function SectionHeader({ title, subtitle, action, to }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-bold text-slate-800 sm:text-lg">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <Link
          to={to}
          className="flex shrink-0 items-center gap-1 text-xs font-semibold text-green-700 hover:text-green-900 sm:text-sm"
        >
          {action}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Delivered: "bg-green-50 text-green-700",
    Preparing: "bg-orange-50 text-orange-700",
    "Out for Delivery": "bg-blue-50 text-blue-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-xs ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminDashboard() {
  const [period, setPeriod] = useState("Weekly");
  const [requests, setRequests] = useState(approvalRequests);

  const handleApproval = (id, approved) => {
    setRequests((previous) =>
      previous.filter((request) => request.id !== id)
    );

    // Frontend demonstration only.
    console.log(
      approved ? "Kitchen approved:" : "Kitchen rejected:",
      id
    );
  };

  const chartData = revenueData[period];

  return (
    <div className="space-y-7">

      {/* Welcome Section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-green-700">
            Sunday, 13 December 2026
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome back, Super Admin!
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening across your TiffinBox platform.
          </p>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <CalendarDays size={17} />
          Today
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon =
            stat.trend === "up" ? TrendingUp : TrendingDown;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
                >
                  <Icon size={23} />
                </div>

                <button
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                  aria-label={`More about ${stat.title}`}
                >
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </h3>

                <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[11px] font-semibold text-green-700">
                  <TrendIcon size={12} />
                  {stat.change}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart and Order Status */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Revenue Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Revenue Overview
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Platform revenue performance
              </p>
            </div>

            <div className="flex w-fit rounded-xl bg-slate-100 p-1">
              {["Weekly", "Monthly", "Yearly"].map((item) => (
                <button
                  key={item}
                  onClick={() => setPeriod(item)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    period === item
                      ? "bg-[#153D2B] text-white shadow"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <p className="text-xs font-medium text-slate-500">
              Total Revenue
            </p>

            <div className="mt-1 flex items-center gap-3">
              <h3 className="text-3xl font-bold text-slate-900">
                ₹8,45,250
              </h3>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-700">
                <TrendingUp size={14} />
                15.6%
              </span>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="mt-8 flex h-56 items-end gap-3 border-b border-slate-200 pb-2 sm:gap-5">
            {chartData.map((item, index) => (
              <div
                key={item.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-full w-full items-end">
                  <div
                    title={`${item.label}: ${item.value}%`}
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      index === chartData.length - 1
                        ? "bg-[#153D2B]"
                        : "bg-green-200 hover:bg-green-400"
                    }`}
                    style={{ height: `${item.value}%` }}
                  />
                </div>

                <span className="whitespace-nowrap text-[10px] text-slate-400 sm:text-xs">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#153D2B]" />
              Revenue trend
            </span>
            <span>Illustrative chart data</span>
          </div>
        </div>

        {/* Order Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            title="Order Overview"
            subtitle="Current order distribution"
            action="View All"
            to="/admin/orders"
          />

          <div className="mt-6 flex items-center justify-center">
            <div
              className="relative flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#22c55e 0% 62%, #fb923c 62% 79%, #3b82f6 79% 91%, #f87171 91% 100%)",
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-slate-900">
                  8,492
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  Total Orders
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            {orderStatus.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                    {item.label}
                  </span>
                  <span className="font-bold text-slate-800">
                    {item.count.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeader
          title="Recent Orders"
          subtitle="Latest orders across all cloud kitchens"
          action="View All Orders"
          to="/admin/orders"
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-xs text-slate-500">
                <th className="px-3 py-4 font-semibold">ORDER ID</th>
                <th className="px-3 py-4 font-semibold">CUSTOMER</th>
                <th className="px-3 py-4 font-semibold">CLOUD KITCHEN</th>
                <th className="px-3 py-4 font-semibold">DATE</th>
                <th className="px-3 py-4 font-semibold">AMOUNT</th>
                <th className="px-3 py-4 font-semibold">STATUS</th>
                <th className="px-3 py-4 text-center font-semibold">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-100 text-sm last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-3 py-4 font-semibold text-green-800">
                    {order.id}
                  </td>
                  <td className="px-3 py-4 font-medium text-slate-700">
                    {order.customer}
                  </td>
                  <td className="px-3 py-4 text-slate-600">
                    {order.kitchen}
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    {order.date}
                  </td>
                  <td className="px-3 py-4 font-semibold text-slate-800">
                    ₹{order.amount}
                  </td>
                  <td className="px-3 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-3 py-4 text-center">
                    <Link
                      to="/admin/orders"
                      title="View orders"
                      className="inline-flex rounded-lg p-2 text-slate-500 hover:bg-green-50 hover:text-green-700"
                    >
                      <Eye size={17} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approvals and Top Kitchens */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Pending Approvals */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            title="Kitchen Approval Requests"
            subtitle={`${requests.length} applications awaiting review`}
            action="View All"
            to="/admin/owners/approvals"
          />

          <div className="space-y-4">
            {requests.length > 0 ? (
              requests.map((request) => (
                <div
                  key={request.id}
                  className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 font-bold text-green-800">
                      {request.initials}
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-800">
                        {request.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {request.owner} · {request.location}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        Submitted {request.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:justify-end">
                    <button
                      onClick={() =>
                        handleApproval(request.id, false)
                      }
                      className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Reject
                    </button>

                    <button
                      onClick={() =>
                        handleApproval(request.id, true)
                      }
                      className="rounded-lg bg-[#153D2B] px-3 py-2 text-xs font-semibold text-white hover:bg-green-800"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl bg-green-50 p-8 text-center">
                <CheckCircle2
                  size={30}
                  className="mx-auto text-green-700"
                />
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  All caught up!
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  No pending approval requests.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Top Kitchens */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            title="Top Performing Kitchens"
            subtitle="Based on order volume"
            action="View All"
            to="/admin/owners"
          />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[430px] text-left">
              <thead>
                <tr className="border-y border-slate-100 text-xs text-slate-500">
                  <th className="py-3 font-semibold">KITCHEN</th>
                  <th className="py-3 font-semibold">ORDERS</th>
                  <th className="py-3 font-semibold">REVENUE</th>
                  <th className="py-3 font-semibold">RATING</th>
                </tr>
              </thead>

              <tbody>
                {topKitchens.map((kitchen, index) => (
                  <tr
                    key={kitchen.name}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-xs font-bold text-green-800">
                          {kitchen.initials}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">
                            {kitchen.name}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Rank #{index + 1}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-xs font-medium text-slate-600">
                      {kitchen.orders.toLocaleString("en-IN")}
                    </td>
                    <td className="py-4 text-xs font-semibold text-slate-800">
                      {kitchen.revenue}
                    </td>
                    <td className="py-4 text-xs font-semibold text-orange-600">
                      ★ {kitchen.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeader
          title="Recent Platform Activity"
          subtitle="Latest activity across TiffinBox"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div
                key={index}
                className="flex gap-3 rounded-xl border border-slate-100 p-4"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
                >
                  <Icon size={19} />
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-800">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-2 text-[10px] text-slate-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl bg-[#153D2B] p-5 text-white shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold">Quick Actions</h2>
          <p className="mt-1 text-xs text-green-100/70">
            Quickly access important platform management pages.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {[
            {
              name: "Manage Users",
              path: "/admin/users",
              icon: Users,
            },
            {
              name: "Kitchen Approvals",
              path: "/admin/owners/approvals",
              icon: ClipboardCheck,
            },
            {
              name: "Manage Orders",
              path: "/admin/orders",
              icon: ShoppingBag,
            },
            {
              name: "Food Categories",
              path: "/admin/categories",
              icon: Utensils,
            },
            {
              name: "Manage Coupons",
              path: "/admin/coupons",
              icon: Ticket,
            },
          ].map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.name}
                to={action.path}
                className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-4 text-center transition hover:bg-white/20"
              >
                <Icon size={22} className="text-green-200" />
                <span className="text-xs font-semibold">
                  {action.name}
                </span>
                <ArrowUpRight size={14} className="text-green-200" />
              </Link>
            );
          })}
        </div>
      </div>

      <p className="pb-2 text-center text-xs text-slate-400">
        TiffinBox Super Admin Dashboard · Demo Data
      </p>
    </div>
  );
}

