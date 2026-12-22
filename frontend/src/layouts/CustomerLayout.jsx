
import { useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import axios from "axios";

import {
  LayoutDashboard,
  Store,
  Grid2X2,
  CalendarDays,
  ShoppingCart,
  ClipboardList,
  CreditCard,
  Heart,
  Star,
  MapPin,
  User,
  Settings,
  Headphones,
  Bell,
  Menu,
  X,
  Utensils,
  ChevronRight,
  LogOut,
  Wallet,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/user/dashboard", icon: LayoutDashboard },
      { name: "Explore Kitchens", path: "/user/kitchens", icon: Store },
      { name: "Categories", path: "/user/categories", icon: Grid2X2 },
      { name: "Daily Menu", path: "/user/daily-menu", icon: CalendarDays },
    ],
  },
  {
    title: "MY ORDERS",
    items: [
      { name: "My Cart", path: "/user/cart", icon: ShoppingCart },
      { name: "My Orders", path: "/user/orders", icon: ClipboardList },
      { name: "Meal Plans", path: "/user/plans", icon: Utensils },
      { name: "Subscriptions", path: "/user/subscriptions", icon: CreditCard },
    ],
  },
  {
    title: "SAVED & ACTIVITY",
    items: [
      { name: "Saved Kitchens", path: "/user/favourites", icon: Heart },
      { name: "My Reviews", path: "/user/reviews", icon: Star },
      { name: "Payment History", path: "/user/payments", icon: Wallet },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { name: "My Profile", path: "/user/profile", icon: User },
      { name: "My Addresses", path: "/user/addresses", icon: MapPin },
      { name: "Notifications", path: "/user/notifications", icon: Bell },
      { name: "Settings", path: "/user/settings", icon: Settings },
      { name: "Help & Support", path: "/user/support", icon: Headphones },
    ],
  },
];

export default function CustomerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const pageName =
    navigation
      .flatMap((section) => section.items)
      .find((item) => item.path === location.pathname)?.name ||
    "Customer Portal";

  // Backend Logout
  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        {
          withCredentials: true,
        }
      );

      console.log("Customer logout response:", response.data);

      // Clear frontend user data after successful backend logout
      localStorage.removeItem("tiffinbox_user");

      // Redirect to login
      navigate("/login", { replace: true });
    } catch (error) {
      console.error(
        "Customer logout error:",
        error.response?.data || error.message
      );

      // Do not silently pretend that server logout succeeded.
      // The user can retry if the request fails.
      alert(
        error.response?.data?.message ||
          "Logout failed. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <Link
            to="/user/dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-2xl text-white">
              🍱
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-gray-900">
                Tiffin<span className="text-green-600">Box</span>
              </h1>
              <p className="text-xs text-gray-400">Customer Portal</p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((section) => (
            <div key={section.title}>
              <p className="mb-3 px-3 text-[11px] font-bold tracking-widest text-gray-400">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                          isActive
                            ? "bg-green-50 text-green-700"
                            : "text-gray-600 hover:bg-gray-50 hover:text-green-700"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3">
                            <Icon
                              size={19}
                              className={
                                isActive
                                  ? "text-green-600"
                                  : "text-gray-400 group-hover:text-green-600"
                              }
                            />
                            {item.name}
                          </span>

                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-green-600" />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar bottom */}
        <div className="border-t border-gray-100 p-4">
          <div className="mb-3 rounded-xl bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-700">
              <Headphones size={19} />
              <span className="text-sm font-bold">Need Help?</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-gray-600">
              Have a question about your order?
            </p>

            <Link
              to="/user/support"
              onClick={() => setSidebarOpen(false)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-green-700"
            >
              Contact Support <ChevronRight size={14} />
            </Link>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={19} />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {pageName}
              </h2>

              <p className="hidden text-xs text-gray-400 sm:block">
                Welcome to your TiffinBox account
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/user/notifications"
              className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-green-50 hover:text-green-600"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </Link>

            <Link
              to="/user/profile"
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-gray-50"
            >
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-green-100 font-bold text-green-700">
                <User size={21} />
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-bold text-gray-800">
                  My Account
                </p>
                <p className="text-xs text-gray-400">Customer</p>
              </div>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 bg-white px-6 py-5 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} TiffinBox. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
