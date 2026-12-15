
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  Store,
  UserCheck,
  UserX,
  Search,
  Eye,
  Ban,
  CheckCircle2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShieldCheck,
  ShoppingBag,
  RefreshCw,
} from "lucide-react";

// Mock users
const initialUsers = [
  {
    id: "USR001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 9876543210",
    role: "Customer",
    status: "Active",
    city: "Indore",
    joined: "2026-11-20",
    orders: 24,
    avatar: "RS",
  },
  {
    id: "USR002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 9876543211",
    role: "Customer",
    status: "Active",
    city: "Bhopal",
    joined: "2026-11-18",
    orders: 18,
    avatar: "PV",
  },
  {
    id: "OWN001",
    name: "Amit Patel",
    email: "amit@maakakitchen.com",
    phone: "+91 9876543212",
    role: "Owner",
    status: "Active",
    city: "Indore",
    joined: "2026-10-12",
    orders: 152,
    avatar: "AP",
    kitchen: "Maa Ka Kitchen",
  },
  {
    id: "USR003",
    name: "Neha Singh",
    email: "neha.singh@gmail.com",
    phone: "+91 9876543213",
    role: "Customer",
    status: "Blocked",
    city: "Gwalior",
    joined: "2026-09-25",
    orders: 5,
    avatar: "NS",
  },
  {
    id: "OWN002",
    name: "Vikas Verma",
    email: "vikas@healthybites.com",
    phone: "+91 9876543214",
    role: "Owner",
    status: "Active",
    city: "Bhopal",
    joined: "2026-10-05",
    orders: 98,
    avatar: "VV",
    kitchen: "Healthy Bites",
  },
  {
    id: "USR004",
    name: "Arjun Patel",
    email: "arjun.patel@gmail.com",
    phone: "+91 9876543215",
    role: "Customer",
    status: "Active",
    city: "Indore",
    joined: "2026-08-15",
    orders: 32,
    avatar: "AP",
  },
  {
    id: "OWN003",
    name: "Ritika Jain",
    email: "ritika@dabbahouse.com",
    phone: "+91 9876543216",
    role: "Owner",
    status: "Inactive",
    city: "Gwalior",
    joined: "2026-07-19",
    orders: 42,
    avatar: "RJ",
    kitchen: "Daily Dabba House",
  },
  {
    id: "USR005",
    name: "Karan Mehta",
    email: "karan.mehta@gmail.com",
    phone: "+91 9876543217",
    role: "Customer",
    status: "Active",
    city: "Ujjain",
    joined: "2026-12-01",
    orders: 12,
    avatar: "KM",
  },
  {
    id: "USR006",
    name: "Anjali Gupta",
    email: "anjali.gupta@gmail.com",
    phone: "+91 9876543218",
    role: "Customer",
    status: "Active",
    city: "Indore",
    joined: "2026-12-03",
    orders: 8,
    avatar: "AG",
  },
  {
    id: "OWN004",
    name: "Suresh Yadav",
    email: "suresh@punjabitadka.com",
    phone: "+91 9876543219",
    role: "Owner",
    status: "Blocked",
    city: "Bhopal",
    joined: "2026-06-22",
    orders: 64,
    avatar: "SY",
    kitchen: "The Punjabi Tadka",
  },
];

const statusStyles = {
  Active: "bg-green-50 text-green-700",
  Inactive: "bg-slate-100 text-slate-600",
  Blocked: "bg-red-50 text-red-700",
};

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-slate-900">
        {value}
      </h3>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Inactive
      }`}
    >
      {status}
    </span>
  );
}

export default function ManageUsers() {
  const navigate = useNavigate();

  const [users, setUsers] = useState(initialUsers);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const usersPerPage = 6;

  // Search and filter users
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone.includes(query) ||
        user.id.toLowerCase().includes(query) ||
        (user.kitchen || "").toLowerCase().includes(query);

      const matchesRole =
        activeTab === "All" ||
        (activeTab === "Customers" && user.role === "Customer") ||
        (activeTab === "Owners" && user.role === "Owner");

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      const matchesCity =
        cityFilter === "All" || user.city === cityFilter;

      const daysSinceJoined =
        (new Date() - new Date(user.joined)) / (1000 * 60 * 60 * 24);

      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "7 Days" &&
          daysSinceJoined >= 0 &&
          daysSinceJoined <= 7) ||
        (dateFilter === "30 Days" &&
          daysSinceJoined >= 0 &&
          daysSinceJoined <= 30);

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus &&
        matchesCity &&
        matchesDate
      );
    });
  }, [
    users,
    activeTab,
    search,
    statusFilter,
    cityFilter,
    dateFilter,
  ]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  // Statistics
  const customerCount = users.filter(
    (user) => user.role === "Customer"
  ).length;

  const ownerCount = users.filter(
    (user) => user.role === "Owner"
  ).length;

  const activeCount = users.filter(
    (user) => user.status === "Active"
  ).length;

  const blockedCount = users.filter(
    (user) => user.status === "Blocked"
  ).length;

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setCityFilter("All");
    setDateFilter("All");
    setActiveTab("All");
    setCurrentPage(1);
  };

  // Change account status
  const changeStatus = (id, status) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id ? { ...user, status } : user
      )
    );

    setSelectedUser((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );

    setConfirmAction(null);
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers((previous) =>
      previous.filter((user) => user.id !== id)
    );

    setConfirmAction(null);
    setSelectedUser(null);
  };

  // Export CSV
  const exportUsers = () => {
    const headers = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Role",
      "Status",
      "City",
      "Joined",
      "Orders",
    ];

    const rows = filteredUsers.map((user) => [
      user.id,
      user.name,
      user.email,
      user.phone,
      user.role,
      user.status,
      user.city,
      user.joined,
      user.orders,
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
    link.download = "tiffinbox-users.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Navigate directly to user details page
  const openUserProfile = (user) => {
    navigate(`/admin/users/${encodeURIComponent(user.id)}`);
  };

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-green-700">
            User Management
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Manage Users
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage customers and cloud kitchen owners across TiffinBox.
          </p>
        </div>

        <button
          type="button"
          onClick={exportUsers}
          className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <Download size={17} />
          Export Users
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value={users.length}
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Customers"
          value={customerCount}
          icon={UserCheck}
          color="bg-green-50 text-green-700"
        />

        <StatCard
          title="Cloud Kitchen Owners"
          value={ownerCount}
          icon={Store}
          color="bg-purple-50 text-purple-600"
        />

        <StatCard
          title="Active Accounts"
          value={activeCount}
          icon={CheckCircle2}
          color="bg-orange-50 text-orange-600"
        />
      </div>

      {/* Blocked Accounts Summary */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-red-100 bg-red-50/70 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-red-100 p-3 text-red-600">
            <UserX size={21} />
          </div>

          <div>
            <p className="text-sm font-bold text-slate-800">
              Blocked Accounts
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Accounts currently restricted on the platform.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-red-700">
            {blockedCount}
          </span>

          <button
            type="button"
            onClick={() => {
              setStatusFilter("Blocked");
              setCurrentPage(1);
            }}
            className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-red-700 shadow-sm hover:bg-red-100"
          >
            View Blocked
          </button>
        </div>
      </div>

      {/* User Management Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 pt-5">
          <div className="flex gap-5">
            {[
              { name: "All", count: users.length },
              { name: "Customers", count: customerCount },
              { name: "Owners", count: ownerCount },
            ].map((tab) => (
              <button
                type="button"
                key={tab.name}
                onClick={() => {
                  setActiveTab(tab.name);
                  setCurrentPage(1);
                }}
                className={`border-b-2 pb-4 text-sm font-semibold transition ${
                  activeTab === tab.name
                    ? "border-[#153D2B] text-[#153D2B]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab.name}

                <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-green-700"
          >
            <RefreshCw size={14} />
            Reset Filters
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, email, phone..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-700"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Blocked">Blocked</option>
          </select>

          <select
            value={cityFilter}
            onChange={(e) => {
              setCityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-700"
          >
            <option value="All">All Cities</option>
            <option value="Indore">Indore</option>
            <option value="Bhopal">Bhopal</option>
            <option value="Gwalior">Gwalior</option>
            <option value="Ujjain">Ujjain</option>
          </select>

          <select
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-700"
          >
            <option value="All">All Registration Dates</option>
            <option value="7 Days">Last 7 Days</option>
            <option value="30 Days">Last 30 Days</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold tracking-wide text-slate-500">
                <th className="px-5 py-4">USER</th>
                <th className="px-4 py-4">USER ID</th>
                <th className="px-4 py-4">ROLE</th>
                <th className="px-4 py-4">CITY</th>
                <th className="px-4 py-4">JOINED DATE</th>
                <th className="px-4 py-4">STATUS</th>
                <th className="px-4 py-4 text-center">ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-slate-100 text-sm transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800">
                        {user.avatar}
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800">
                          {user.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 font-medium text-slate-600">
                    {user.id}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        user.role === "Owner"
                          ? "bg-purple-50 text-purple-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {user.role === "Owner" ? "Kitchen Owner" : "Customer"}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-slate-600">
                    {user.city}
                  </td>

                  <td className="px-4 py-4 text-slate-500">
                    {new Date(user.joined).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge status={user.status} />
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-1">

                      {/* FIXED: Eye button navigates directly to profile */}
                      <button
                        type="button"
                        onClick={() => openUserProfile(user)}
                        title="View Full Profile"
                        aria-label={`View profile of ${user.name}`}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      {user.status === "Blocked" ? (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              type: "status",
                              user,
                              status: "Active",
                            })
                          }
                          title="Unblock account"
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle2 size={17} />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({
                              type: "status",
                              user,
                              status: "Blocked",
                            })
                          }
                          title="Block account"
                          className="rounded-lg p-2 text-orange-600 hover:bg-orange-50"
                        >
                          <Ban size={17} />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setConfirmAction({
                            type: "delete",
                            user,
                          })
                        }
                        title="Delete user"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {paginatedUsers.length === 0 && (
            <div className="px-5 py-16 text-center">
              <Users
                size={35}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-3 font-semibold text-slate-800">
                No users found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-sm font-semibold text-green-700 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredUsers.length === 0
              ? 0
              : (currentPage - 1) * usersPerPage + 1}
            {" "}to{" "}
            {Math.min(currentPage * usersPerPage, filteredUsers.length)}
            {" "}of {filteredUsers.length} users
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((previous) => previous - 1)
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                type="button"
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 min-w-9 rounded-lg px-3 text-xs font-semibold ${
                  currentPage === page
                    ? "bg-[#153D2B] text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((previous) => previous + 1)
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  User Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Account information and activity
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-xl font-bold text-green-800">
                  {selectedUser.avatar}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {selectedUser.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {selectedUser.role === "Owner"
                      ? "Cloud Kitchen Owner"
                      : "Customer"}
                  </p>

                  <div className="mt-2">
                    <StatusBadge status={selectedUser.status} />
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: ShieldCheck,
                    label: "User ID",
                    value: selectedUser.id,
                  },
                  {
                    icon: Mail,
                    label: "Email Address",
                    value: selectedUser.email,
                  },
                  {
                    icon: Phone,
                    label: "Phone Number",
                    value: selectedUser.phone,
                  },
                  {
                    icon: MapPin,
                    label: "City",
                    value: selectedUser.city,
                  },
                  {
                    icon: CalendarDays,
                    label: "Registration Date",
                    value: new Date(
                      selectedUser.joined
                    ).toLocaleDateString("en-IN"),
                  },
                  {
                    icon: ShoppingBag,
                    label: "Total Orders",
                    value: selectedUser.orders,
                  },
                  ...(selectedUser.kitchen
                    ? [
                        {
                          icon: Store,
                          label: "Kitchen Name",
                          value: selectedUser.kitchen,
                        },
                      ]
                    : []),
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0"
                    >
                      <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                        <Icon size={17} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">
                          {item.label}
                        </p>

                        <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setConfirmAction({
                      type: "status",
                      user: selectedUser,
                      status:
                        selectedUser.status === "Blocked"
                          ? "Active"
                          : "Blocked",
                    })
                  }
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {selectedUser.status === "Blocked"
                    ? "Unblock Account"
                    : "Block Account"}
                </button>

                {/* FIXED: use selectedUser.id */}
                <button
                  type="button"
                  onClick={() => openUserProfile(selectedUser)}
                  className="flex flex-1 items-center justify-center rounded-xl bg-[#153D2B] px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
                >
                  Full Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              {confirmAction.type === "delete" ? (
                <Trash2 size={23} />
              ) : (
                <Ban size={23} />
              )}
            </div>

            <h3 className="mt-4 text-center text-lg font-bold text-slate-900">
              {confirmAction.type === "delete"
                ? "Delete User?"
                : `${confirmAction.status} Account?`}
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              {confirmAction.type === "delete"
                ? `Are you sure you want to remove ${confirmAction.user.name} from this demo user list?`
                : `Are you sure you want to change ${confirmAction.user.name}'s account status to ${confirmAction.status}?`}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() =>
                  confirmAction.type === "delete"
                    ? deleteUser(confirmAction.user.id)
                    : changeStatus(
                        confirmAction.user.id,
                        confirmAction.status
                      )
                }
                className="flex-1 rounded-xl bg-[#153D2B] px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
