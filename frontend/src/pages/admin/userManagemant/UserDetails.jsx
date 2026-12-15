
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShieldCheck,
  ShoppingBag,
  IndianRupee,
  Ban,
  CheckCircle2,
  Clock,
  Package,
  CreditCard,
  MoreVertical,
} from "lucide-react";

const mockUsers = [
  {
    id: "USR001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 98765 43210",
    role: "Customer",
    status: "Active",
    city: "Indore",
    address: "Vijay Nagar, Indore, Madhya Pradesh",
    joined: "12 Aug 2026",
    orders: 24,
    totalSpent: 12580,
    lastActive: "Today",
    avatar: "RS",
  },
  {
    id: "USR002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 98765 12345",
    role: "Customer",
    status: "Active",
    city: "Bhopal",
    address: "MP Nagar, Bhopal, Madhya Pradesh",
    joined: "20 Sep 2026",
    orders: 18,
    totalSpent: 8940,
    lastActive: "Yesterday",
    avatar: "PV",
  },
  {
    id: "OWN001",
    name: "Amit Patel",
    email: "amit.patel@gmail.com",
    phone: "+91 91234 56789",
    role: "Cloud Kitchen Owner",
    status: "Active",
    city: "Indore",
    address: "Palasia, Indore, Madhya Pradesh",
    joined: "05 Jul 2026",
    orders: 0,
    totalSpent: 0,
    lastActive: "Today",
    avatar: "AP",
  },
  {
    id: "USR003",
    name: "Neha Singh",
    email: "neha.singh@gmail.com",
    phone: "+91 99887 76655",
    role: "Customer",
    status: "Blocked",
    city: "Gwalior",
    address: "City Centre, Gwalior, Madhya Pradesh",
    joined: "15 Oct 2026",
    orders: 7,
    totalSpent: 3200,
    lastActive: "10 Dec 2026",
    avatar: "NS",
  },
];

const mockOrders = [
  {
    id: "TBF-1024",
    date: "12 Dec 2026",
    kitchen: "Homely Kitchen",
    amount: 250,
    status: "Delivered",
    payment: "Paid",
  },
  {
    id: "TBF-1021",
    date: "10 Dec 2026",
    kitchen: "Healthy Tiffins",
    amount: 180,
    status: "Delivered",
    payment: "Paid",
  },
  {
    id: "TBF-1018",
    date: "08 Dec 2026",
    kitchen: "Homely Kitchen",
    amount: 320,
    status: "Cancelled",
    payment: "Refunded",
  },
];

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{label}</p>
        <div className="rounded-lg bg-green-50 p-2 text-green-700">
          <Icon size={19} />
        </div>
      </div>
      <h3 className="mt-3 text-2xl font-bold text-gray-900">{value}</h3>
      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const foundUser = mockUsers.find(
      (item) => String(item.id) === String(id)
    );

    return (
      foundUser || {
        id: id || "Unknown",
        name: "Demo User",
        email: "demo@tiffinbox.com",
        phone: "+91 90000 00000",
        role: "Customer",
        status: "Active",
        city: "Indore",
        address: "Indore, Madhya Pradesh",
        joined: "Not available",
        orders: 0,
        totalSpent: 0,
        lastActive: "Not available",
        avatar: "DU",
      }
    );
  });

  const [activeTab, setActiveTab] = useState("Orders");

  const toggleStatus = () => {
    setUser((prev) => ({
      ...prev,
      status: prev.status === "Active" ? "Blocked" : "Active",
    }));
  };

  const tabs = ["Orders", "Activity"];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/admin/users")}
            className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
          >
            <ArrowLeft size={17} />
            Back to Users
          </button>

          <h1 className="text-2xl font-bold text-gray-900">
            User Details
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage this user's account information.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              user.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {user.status}
          </span>

          <button
            onClick={toggleStatus}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${
              user.status === "Active"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-700 hover:bg-green-800"
            }`}
          >
            {user.status === "Active" ? (
              <Ban size={16} />
            ) : (
              <CheckCircle2 size={16} />
            )}
            {user.status === "Active" ? "Block User" : "Unblock User"}
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 md:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-800">
            {user.avatar}
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">
              {user.name}
            </h2>
            <p className="mt-1 text-sm text-gray-500">{user.email}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                {user.role}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                User ID: #{user.id}
              </span>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-gray-500">Member since</p>
            <p className="mt-1 font-semibold text-gray-800">
              {user.joined}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Last active: {user.lastActive}
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={ShoppingBag}
          label="Total Orders"
          value={user.orders}
          description="Orders placed by this user"
        />
        <StatCard
          icon={IndianRupee}
          label="Total Spent"
          value={`₹${user.totalSpent.toLocaleString("en-IN")}`}
          description="Total order value"
        />
        <StatCard
          icon={ShieldCheck}
          label="Account Status"
          value={user.status}
          description="Current account standing"
        />
        <StatCard
          icon={CalendarDays}
          label="Member Since"
          value={user.joined.split(" ").slice(1).join(" ")}
          description={user.joined}
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Personal Information */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="mb-6 text-lg font-bold text-gray-900">
            Personal Information
          </h3>

          <div className="space-y-6">
            <InfoItem
              icon={UserRound}
              label="Full Name"
              value={user.name}
            />
            <InfoItem
              icon={Mail}
              label="Email Address"
              value={user.email}
            />
            <InfoItem
              icon={Phone}
              label="Phone Number"
              value={user.phone}
            />
            <InfoItem
              icon={MapPin}
              label="City"
              value={user.city}
            />
            <InfoItem
              icon={MapPin}
              label="Full Address"
              value={user.address}
            />
            <InfoItem
              icon={CalendarDays}
              label="Registration Date"
              value={user.joined}
            />
          </div>
        </div>

        {/* Orders and Activity */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-gray-900">
              User Overview
            </h3>

            <div className="flex rounded-lg bg-gray-100 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-md px-4 py-2 text-sm font-medium ${
                    activeTab === tab
                      ? "bg-white text-green-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "Orders" ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-xs uppercase text-gray-500">
                    <th className="px-3 py-3 font-semibold">Order ID</th>
                    <th className="px-3 py-3 font-semibold">Date</th>
                    <th className="px-3 py-3 font-semibold">Kitchen</th>
                    <th className="px-3 py-3 font-semibold">Amount</th>
                    <th className="px-3 py-3 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {user.orders > 0 ? (
                    mockOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-b border-gray-100 text-sm"
                      >
                        <td className="px-3 py-4 font-semibold text-gray-800">
                          {order.id}
                        </td>
                        <td className="px-3 py-4 text-gray-600">
                          {order.date}
                        </td>
                        <td className="px-3 py-4 text-gray-600">
                          {order.kitchen}
                        </td>
                        <td className="px-3 py-4 font-medium text-gray-800">
                          ₹{order.amount}
                        </td>
                        <td className="px-3 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              order.status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="py-10 text-center text-sm text-gray-500"
                      >
                        No orders found for this account.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <p className="mt-4 text-xs text-gray-400">
                Demo order records for frontend preview.
              </p>
            </div>
          ) : (
            <div className="space-y-5 py-3">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-green-100 p-2 text-green-700">
                  <UserRound size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Account registered
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {user.joined}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-full bg-blue-100 p-2 text-blue-700">
                  <ShoppingBag size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {user.orders} orders recorded
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Demo activity summary
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-full bg-orange-100 p-2 text-orange-700">
                  <Clock size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Last account activity
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {user.lastActive}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Account Actions */}
      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="text-lg font-bold text-gray-900">
          Account Actions
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Manage this user's access to the TiffinBox platform.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() =>
              window.alert("Demo: User notification feature")
            }
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Mail size={16} />
            Send Notification
          </button>

          <button
            onClick={() =>
              window.alert("Demo: Account review feature")
            }
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ShieldCheck size={16} />
            Review Account
          </button>

          <button
            onClick={toggleStatus}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${
              user.status === "Active"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-700 hover:bg-green-800"
            }`}
          >
            {user.status === "Active" ? (
              <Ban size={16} />
            ) : (
              <CheckCircle2 size={16} />
            )}
            {user.status === "Active" ? "Block Account" : "Activate Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
