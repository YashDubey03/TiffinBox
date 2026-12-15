
import { useMemo, useState } from "react";
import {
  Bell,
  Search,
  Send,
  Plus,
  Trash2,
  Eye,
  Pencil,
  X,
  Users,
  Store,
  ShoppingBag,
  CheckCircle,
  Clock,
  AlertCircle,
  Megaphone,
  CalendarDays,
  Filter,
  RefreshCw,
} from "lucide-react";

const initialNotifications = [
  {
    id: "NOT001",
    title: "Welcome to TiffinBox!",
    message: "Discover fresh and delicious meals from kitchens near you.",
    type: "Announcement",
    audience: "All Users",
    status: "Sent",
    sent: 1250,
    date: "2026-12-14",
    time: "10:30 AM",
    createdBy: "Super Admin",
  },
  {
    id: "NOT002",
    title: "New Kitchen Available",
    message: "Healthy Tiffins is now available on TiffinBox. Explore their menu today.",
    type: "Promotion",
    audience: "Customers",
    status: "Sent",
    sent: 850,
    date: "2026-12-13",
    time: "12:00 PM",
    createdBy: "Super Admin",
  },
  {
    id: "NOT003",
    title: "Complete Your Kitchen Profile",
    message: "Please complete your kitchen profile to improve visibility.",
    type: "Reminder",
    audience: "Kitchen Owners",
    status: "Scheduled",
    sent: 0,
    date: "2026-12-18",
    time: "09:00 AM",
    createdBy: "Super Admin",
  },
  {
    id: "NOT004",
    title: "Platform Maintenance",
    message: "TiffinBox services may be temporarily unavailable during scheduled maintenance.",
    type: "Alert",
    audience: "All Users",
    status: "Draft",
    sent: 0,
    date: "2026-12-20",
    time: "08:00 PM",
    createdBy: "Super Admin",
  },
  {
    id: "NOT005",
    title: "New Subscription Plans",
    message: "Explore weekly and monthly meal subscription plans.",
    type: "Promotion",
    audience: "Customers",
    status: "Sent",
    sent: 640,
    date: "2026-12-10",
    time: "11:15 AM",
    createdBy: "Super Admin",
  },
  {
    id: "NOT006",
    title: "Order Management Reminder",
    message: "Keep your kitchen order statuses updated for customers.",
    type: "Reminder",
    audience: "Kitchen Owners",
    status: "Failed",
    sent: 0,
    date: "2026-12-09",
    time: "02:00 PM",
    createdBy: "Super Admin",
  },
];

const emptyForm = {
  title: "",
  message: "",
  type: "Announcement",
  audience: "All Users",
  scheduleDate: "",
  scheduleTime: "10:00",
};

const statusStyles = {
  Sent: "bg-green-50 text-green-700",
  Scheduled: "bg-blue-50 text-blue-700",
  Draft: "bg-gray-100 text-gray-600",
  Failed: "bg-red-50 text-red-600",
};

const typeStyles = {
  Announcement: "bg-purple-50 text-purple-700",
  Promotion: "bg-orange-50 text-orange-700",
  Reminder: "bg-blue-50 text-blue-700",
  Alert: "bg-red-50 text-red-700",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <h3 className="mt-4 text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  );
}

export default function NotificationsManagement() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [audienceFilter, setAudienceFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const stats = useMemo(
    () => ({
      total: notifications.length,
      sent: notifications.filter((n) => n.status === "Sent").length,
      scheduled: notifications.filter((n) => n.status === "Scheduled").length,
      drafts: notifications.filter((n) => n.status === "Draft").length,
      failed: notifications.filter((n) => n.status === "Failed").length,
      recipients: notifications.reduce((sum, n) => sum + n.sent, 0),
    }),
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesSearch =
        notification.title.toLowerCase().includes(search.toLowerCase()) ||
        notification.id.toLowerCase().includes(search.toLowerCase()) ||
        notification.message.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || notification.status === statusFilter;

      const matchesType =
        typeFilter === "All" || notification.type === typeFilter;

      const matchesAudience =
        audienceFilter === "All" || notification.audience === audienceFilter;

      const matchesTab =
        activeTab === "All" || notification.status === activeTab;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesAudience &&
        matchesTab
      );
    });
  }, [
    notifications,
    search,
    statusFilter,
    typeFilter,
    audienceFilter,
    activeTab,
  ]);

  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (notification) => {
    setEditingId(notification.id);
    setForm({
      title: notification.title,
      message: notification.message,
      type: notification.type,
      audience: notification.audience,
      scheduleDate: notification.date,
      scheduleTime: "10:00",
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.message.trim()) {
      showToast("Please fill in the title and message.");
      return;
    }

    const status = form.scheduleDate ? "Scheduled" : "Draft";
    const date = form.scheduleDate || new Date().toISOString().slice(0, 10);

    if (editingId) {
      setNotifications((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...form,
                title: form.title.trim(),
                message: form.message.trim(),
                date,
                status,
                time: form.scheduleTime,
              }
            : item
        )
      );
      showToast("Notification updated successfully.");
    } else {
      const newNotification = {
        id: `NOT${String(Date.now()).slice(-6)}`,
        title: form.title.trim(),
        message: form.message.trim(),
        type: form.type,
        audience: form.audience,
        status,
        sent: 0,
        date,
        time: form.scheduleTime,
        createdBy: "Super Admin",
      };

      setNotifications((prev) => [newNotification, ...prev]);
      showToast(status === "Scheduled" ? "Notification scheduled." : "Draft saved.");
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const sendNotification = (notification) => {
    if (notification.status === "Sent") {
      showToast("This notification has already been sent.");
      return;
    }

    const recipientCount =
      notification.audience === "All Users"
        ? 2850
        : notification.audience === "Customers"
          ? 2400
          : 450;

    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notification.id
          ? {
              ...item,
              status: "Sent",
              sent: recipientCount,
              date: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );

    showToast("Demo notification marked as sent.");
  };

  const deleteNotification = (id) => {
    if (!window.confirm("Are you sure you want to delete this notification?")) {
      return;
    }

    setNotifications((prev) => prev.filter((item) => item.id !== id));
    showToast("Notification deleted.");
  };

  const openDetails = (notification) => {
    setSelectedNotification(notification);
    setShowDetails(true);
  };

  const exportCSV = () => {
    const headers = [
      "ID",
      "Title",
      "Type",
      "Audience",
      "Status",
      "Recipients",
      "Date",
      "Time",
    ];

    const rows = filteredNotifications.map((n) => [
      n.id,
      n.title,
      n.type,
      n.audience,
      n.status,
      n.sent,
      n.date,
      n.time,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tiffinbox-notifications.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setAudienceFilter("All");
    setActiveTab("All");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Admin</span>
              <span>/</span>
              <span className="text-green-700">Notifications Management</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Notifications Management
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Create announcements and manage platform communication.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            <Plus size={18} />
            Create Notification
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Notifications"
            value={stats.total}
            icon={Bell}
            color="bg-purple-50 text-purple-700"
          />
          <StatCard
            title="Sent"
            value={stats.sent}
            icon={CheckCircle}
            color="bg-green-50 text-green-700"
          />
          <StatCard
            title="Scheduled"
            value={stats.scheduled}
            icon={Clock}
            color="bg-blue-50 text-blue-700"
          />
          <StatCard
            title="Drafts"
            value={stats.drafts}
            icon={Pencil}
            color="bg-gray-100 text-gray-700"
          />
        </div>

        {/* Delivery Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <Users size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Recipients</p>
                <p className="text-xl font-bold text-gray-900">
                  {stats.recipients.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Failed Notifications</p>
                <p className="text-xl font-bold text-gray-900">{stats.failed}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <Megaphone size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Delivery Status</p>
                <p className="text-xl font-bold text-gray-900">
                  {stats.sent > 0 ? "Active" : "No activity"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-green-700" />
            <h2 className="font-semibold text-gray-800">Filter Notifications</h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, ID or message..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-green-600"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-600"
            >
              <option value="All">All Statuses</option>
              <option value="Sent">Sent</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Draft">Draft</option>
              <option value="Failed">Failed</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-600"
            >
              <option value="All">All Types</option>
              <option value="Announcement">Announcement</option>
              <option value="Promotion">Promotion</option>
              <option value="Reminder">Reminder</option>
              <option value="Alert">Alert</option>
            </select>

            <select
              value={audienceFilter}
              onChange={(e) => setAudienceFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-600"
            >
              <option value="All">All Audiences</option>
              <option value="All Users">All Users</option>
              <option value="Customers">Customers</option>
              <option value="Kitchen Owners">Kitchen Owners</option>
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="mt-3 flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-800"
          >
            <RefreshCw size={14} />
            Reset Filters
          </button>
        </div>

        {/* Notification Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Notification History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View, edit and manage your notifications.
              </p>
            </div>

            <button
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <Send size={16} />
              Export CSV
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto border-b border-gray-100 px-5 pt-3">
            {["All", "Sent", "Scheduled", "Draft", "Failed"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition ${
                  activeTab === tab
                    ? "border-green-700 text-green-700"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Notification</th>
                  <th className="px-5 py-4 font-semibold">Type</th>
                  <th className="px-5 py-4 font-semibold">Audience</th>
                  <th className="px-5 py-4 font-semibold">Recipients</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredNotifications.map((notification) => (
                  <tr key={notification.id} className="transition hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-900">
                        {notification.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {notification.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${typeStyles[notification.type]}`}
                      >
                        {notification.type}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {notification.audience}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-gray-700">
                      {notification.sent.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700">
                        {formatDate(notification.date)}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {notification.time}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[notification.status]}`}
                      >
                        {notification.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openDetails(notification)}
                          title="View details"
                          className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <Eye size={17} />
                        </button>

                        {notification.status !== "Sent" && (
                          <>
                            <button
                              onClick={() => openEditForm(notification)}
                              title="Edit notification"
                              className="rounded-lg p-2 text-gray-500 hover:bg-green-50 hover:text-green-700"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              onClick={() => sendNotification(notification)}
                              title="Send now"
                              className="rounded-lg p-2 text-gray-500 hover:bg-green-50 hover:text-green-700"
                            >
                              <Send size={17} />
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => deleteNotification(notification.id)}
                          title="Delete notification"
                          className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredNotifications.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <Bell className="mx-auto text-gray-300" size={35} />
                      <p className="mt-3 font-semibold text-gray-700">
                        No notifications found
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        Try changing your filters or create a notification.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </div>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "Edit Notification" : "Create Notification"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Compose a message for your platform users.
                </p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Notification Title *
                </label>
                <input
                  required
                  maxLength={80}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="Enter notification title"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={500}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your notification message..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
                />
                <p className="mt-1 text-right text-xs text-gray-400">
                  {form.message.length}/500 characters
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Notification Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-600"
                  >
                    <option>Announcement</option>
                    <option>Promotion</option>
                    <option>Reminder</option>
                    <option>Alert</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Target Audience
                  </label>
                  <select
                    value={form.audience}
                    onChange={(e) =>
                      setForm({ ...form, audience: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-600"
                  >
                    <option>All Users</option>
                    <option>Customers</option>
                    <option>Kitchen Owners</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-green-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-800">
                  <CalendarDays size={17} />
                  Schedule Notification
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-600">
                      Schedule Date
                    </label>
                    <input
                      type="date"
                      value={form.scheduleDate}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) =>
                        setForm({ ...form, scheduleDate: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-600">
                      Schedule Time
                    </label>
                    <input
                      type="time"
                      value={form.scheduleTime}
                      onChange={(e) =>
                        setForm({ ...form, scheduleTime: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none"
                    />
                  </div>
                </div>

                <p className="mt-2 text-xs text-green-700">
                  Leave the date empty to save this notification as a draft.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
                >
                  {editingId ? "Save Changes" : "Save Notification"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetails && selectedNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h2 className="text-lg font-bold text-gray-900">
                Notification Details
              </h2>
              <button
                onClick={() => setShowDetails(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Notification ID
                </p>
                <p className="mt-1 font-semibold text-gray-800">
                  {selectedNotification.id}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Title
                </p>
                <p className="mt-1 text-lg font-bold text-gray-900">
                  {selectedNotification.title}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Message
                </p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {selectedNotification.message}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400">Type</p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${typeStyles[selectedNotification.type]}`}
                  >
                    {selectedNotification.type}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Status</p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedNotification.status]}`}
                  >
                    {selectedNotification.status}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Audience</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.audience}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Recipients</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.sent.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {formatDate(selectedNotification.date)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Time</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedNotification.time}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-400">Created By</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedNotification.createdBy}
                </p>
              </div>

              <button
                onClick={() => setShowDetails(false)}
                className="w-full rounded-xl bg-green-700 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
