
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  ShoppingBag,
  CreditCard,
  CalendarDays,
  Tag,
  User,
  CheckCircle2,
  Check,
  Trash2,
  ArrowLeft,
  Settings,
  Utensils,
  Clock,
  BellOff,
  CheckCheck,
  X,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_notifications";

const initialNotifications = [
  {
    id: 1,
    type: "Orders",
    title: "Order confirmed!",
    message:
      "Your order #TB1025 has been confirmed by Maa Ka Kitchen.",
    time: "5 minutes ago",
    date: new Date().toISOString(),
    read: false,
    link: "/user/orders",
  },
  {
    id: 2,
    type: "Delivery",
    title: "Your order is on its way",
    message:
      "Your lunch order is out for delivery. Get ready to enjoy your meal!",
    time: "30 minutes ago",
    date: new Date().toISOString(),
    read: false,
    link: "/user/orders",
  },
  {
    id: 3,
    type: "Payments",
    title: "Payment successful",
    message:
      "Your payment of ₹149 for order #TB1024 was successful.",
    time: "2 hours ago",
    date: new Date().toISOString(),
    read: true,
    link: "/user/payments",
  },
  {
    id: 4,
    type: "Subscriptions",
    title: "Subscription reminder",
    message:
      "Your monthly meal plan will renew soon. Check your subscription details.",
    time: "Yesterday",
    date: new Date(Date.now() - 86400000).toISOString(),
    read: true,
    link: "/user/subscriptions",
  },
  {
    id: 5,
    type: "Offers",
    title: "A special offer for you!",
    message:
      "Enjoy 10% off your next order with the demo coupon TIFFIN10.",
    time: "Yesterday",
    date: new Date(Date.now() - 86400000).toISOString(),
    read: false,
    link: "/user/kitchens",
  },
  {
    id: 6,
    type: "Account",
    title: "Welcome to TiffinBox",
    message:
      "Your customer account is ready. Explore kitchens and discover homemade meals.",
    time: "2 days ago",
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    read: true,
    link: "/user/profile",
  },
];

const filters = [
  "All",
  "Unread",
  "Orders",
  "Delivery",
  "Payments",
  "Subscriptions",
  "Offers",
  "Account",
];

const getIcon = (type) => {
  const icons = {
    Orders: ShoppingBag,
    Delivery: Utensils,
    Payments: CreditCard,
    Subscriptions: CalendarDays,
    Offers: Tag,
    Account: User,
  };

  return icons[type] || Bell;
};

const getIconStyle = (type) => {
  const styles = {
    Orders: "bg-blue-50 text-blue-600",
    Delivery: "bg-green-50 text-green-600",
    Payments: "bg-purple-50 text-purple-600",
    Subscriptions: "bg-orange-50 text-orange-600",
    Offers: "bg-pink-50 text-pink-600",
    Account: "bg-gray-100 text-gray-600",
  };

  return styles[type] || "bg-green-50 text-green-600";
};

export default function UserNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setNotifications(JSON.parse(saved));
      } catch {
        setNotifications(initialNotifications);
      }
    } else {
      setNotifications(initialNotifications);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(initialNotifications)
      );
    }
  }, []);

  const saveNotifications = (updated) => {
    setNotifications(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "All") return notifications;

    if (activeFilter === "Unread") {
      return notifications.filter((notification) => !notification.read);
    }

    return notifications.filter(
      (notification) => notification.type === activeFilter
    );
  }, [notifications, activeFilter]);

  const markAsRead = (id) => {
    const updated = notifications.map((notification) =>
      notification.id === id
        ? { ...notification, read: true }
        : notification
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((notification) => ({
      ...notification,
      read: true,
    }));

    saveNotifications(updated);
    setMessage("All notifications marked as read.");
  };

  const deleteNotification = (id) => {
    saveNotifications(
      notifications.filter((notification) => notification.id !== id)
    );
    setMessage("Notification deleted.");
  };

  const clearAll = () => {
    if (notifications.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear all notifications?"
    );

    if (!confirmed) return;

    saveNotifications([]);
    setMessage("All notifications cleared.");
  };

  const getFormattedDate = (date) => {
    if (!date) return "";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "";

    return parsed.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
              🍱
            </div>
            <span className="text-xl font-bold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <Link
            to="/user/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600"
          >
            <ArrowLeft size={17} />
            <span>Back to Home</span>
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-green-600">
              My Account / Notifications
            </p>

            <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-900">
              Notifications
              {unreadCount > 0 && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                  {unreadCount} New
                </span>
              )}
            </h1>

            <p className="mt-2 text-gray-500">
              Stay updated about your orders, payments and subscriptions.
            </p>
          </div>

          <Link
            to="/user/settings"
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-green-300 hover:text-green-700"
          >
            <Settings size={17} />
            Notification Settings
          </Link>
        </div>

        {/* Summary cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Total Notifications
              </p>
              <Bell className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {notifications.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Unread Notifications
              </p>
              <Bell className="text-orange-500" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {unreadCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Read Notifications
              </p>
              <CheckCircle2 className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {notifications.length - unreadCount}
            </h2>
          </div>
        </div>

        {/* Feedback message */}
        {message && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} />
              {message}
            </span>
            <button
              onClick={() => setMessage("")}
              aria-label="Dismiss message"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {/* Notification panel */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Your Notifications
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredNotifications.length} notifications displayed
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-green-300 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCheck size={15} />
                Mark all read
              </button>

              <button
                onClick={clearAll}
                disabled={notifications.length === 0}
                className="flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={15} />
                Clear all
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto border-b border-gray-100 px-5 py-4 sm:px-6">
            {filters.map((filter) => {
              const count =
                filter === "All"
                  ? notifications.length
                  : filter === "Unread"
                    ? unreadCount
                    : notifications.filter(
                        (notification) => notification.type === filter
                      ).length;

              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeFilter === filter
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  {filter}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      activeFilter === filter
                        ? "bg-white/20 text-white"
                        : "bg-white text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Notification list */}
          {filteredNotifications.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <BellOff size={30} />
              </div>

              <h3 className="text-lg font-bold text-gray-900">
                No notifications found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {activeFilter === "Unread"
                  ? "You're all caught up! There are no unread notifications."
                  : "There are no notifications in this category yet."}
              </p>

              {activeFilter !== "All" && (
                <button
                  onClick={() => setActiveFilter("All")}
                  className="mt-5 font-semibold text-green-700 hover:text-green-800"
                >
                  View all notifications
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredNotifications.map((notification) => {
                const Icon = getIcon(notification.type);

                return (
                  <article
                    key={notification.id}
                    className={`flex gap-4 p-5 transition hover:bg-gray-50 sm:p-6 ${
                      !notification.read ? "bg-green-50/40" : "bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${getIconStyle(
                        notification.type
                      )}`}
                    >
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-sm ${
                            notification.read
                              ? "font-semibold text-gray-800"
                              : "font-bold text-gray-900"
                          }`}
                        >
                          {notification.title}
                        </h3>

                        {!notification.read && (
                          <span className="h-2 w-2 rounded-full bg-green-600" />
                        )}

                        <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-500">
                          {notification.type}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {notification.message}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock size={13} />
                          {notification.time}
                        </span>
                        {notification.date && (
                          <span>{getFormattedDate(notification.date)}</span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        {notification.link && (
                          <Link
                            to={notification.link}
                            onClick={() => {
                              if (!notification.read) {
                                markAsRead(notification.id);
                              }
                            }}
                            className="text-xs font-bold text-green-700 hover:text-green-800"
                          >
                            View Details →
                          </Link>
                        )}

                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-green-700"
                          >
                            <Check size={14} />
                            Mark as read
                          </button>
                        )}

                        <button
                          onClick={() =>
                            deleteNotification(notification.id)
                          }
                          className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-gray-100 bg-gray-50 px-5 py-4 text-center">
              <p className="text-xs text-gray-500">
                You're viewing your saved notifications on this device.
              </p>
            </div>
          )}
        </section>

        {/* Help card */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-green-100 bg-green-50 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-green-900">
              Want to control your notifications?
            </h3>
            <p className="mt-1 text-sm text-green-800">
              Choose which updates and offers you want to receive.
            </p>
          </div>

          <Link
            to="/user/settings"
            className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Manage Preferences
          </Link>
        </div>
      </main>
    </div>
  );
}