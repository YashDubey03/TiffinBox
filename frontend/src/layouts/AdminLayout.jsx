
import { useMemo, useState  } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { adminLogout } from "../api/adminLogout ";

import {
  LayoutDashboard,
  Users,
  Store,
  ClipboardCheck,
  Tags,
  Utensils,
  Ticket,
  ShoppingBag,
  Repeat,
  Truck,
  Star,
  Wallet,
  Percent,
  ChartNoAxesCombined,
  Bell,
  Settings,
  UserRound,
  LogOut,
  Menu,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Headset,
  BadgePercent,
  PackageArrowBendUpLeft,
  PanelLeftClose,
} from "lucide-react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "USER MANAGEMENT",
    items: [
      {
        name: "Manage Users",
        path: "/admin/users",
        icon: Users,
      },
      {
        name: "Cloud Kitchens",
        path: "/admin/owners",
        icon: Store,
      },
      {
        name: "Approval Requests",
        path: "/admin/owners/approvals",
        icon: ClipboardCheck,
      },
    ],
  },
  {
    title: "PLATFORM MANAGEMENT",
    items: [
      {
        name: "Food Categories",
        path: "/admin/categories",
        icon: Tags,
      },
      {
        name: "All Food Items",
        path: "/admin/food-items",
        icon: Utensils,
      },
      {
        name: "Offers & Coupons",
        path: "/admin/coupons",
        icon: Ticket,
      },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      {
        name: "All Orders",
        path: "/admin/orders",
        icon: ShoppingBag,
      },
      {
        name: "Subscriptions",
        path: "/admin/subscriptions",
        icon: Repeat,
      },
      {
        name: "Delivery Monitoring",
        path: "/admin/delivery",
        icon: Truck,
      },
      {
        name: "Reviews & Complaints",
        path: "/admin/reviews",
        icon: Star,
      },
      {
 name: "Refunds & Disputes",
 path: "/admin/refunds",
 icon: PackageArrowBendUpLeft,
      },
      {
name : "Support Tickets",
path : "/admin/support",
icon : Headset,
      },
    ],
  },
  {
    title: "FINANCE",
    items: [
      {
        name: "Payments",
        path: "/admin/payments",
        icon: Wallet,
      },
      {
        name: "Commission Management",
        path: "/admin/commissions",
        icon: Percent,
      },
      {
name:"Tax & Invoices",
path: "/admin/taxes",
icon:BadgePercent,
      },
    ],
  },
  {
    title: "ANALYTICS & COMMUNICATION",
    items: [
      {
        name: "Reports & Analytics",
        path: "/admin/analytics",
        icon: ChartNoAxesCombined,
      },
      {
        name: "Notifications",
        path: "/admin/notifications",
        icon: Bell,
      },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        name: "Platform Settings",
        path: "/admin/settings",
        icon: Settings,
      },
      {
        name: "Admin Profile",
        path: "/admin/profile",
        icon: UserRound,
      },
    ],
  },
];


export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

  const filteredNavigation = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return navigation;

    return navigation
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.name.toLowerCase().includes(query)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [search]);

  const allItems = navigation.flatMap((section) => section.items);

  const currentPage =
    allItems.find((item) => location.pathname === item.path)?.name ||
    allItems.find((item) =>
      location.pathname.startsWith(item.path + "/")
    )?.name ||
    "Admin Panel";

 const handleLogout = async () => {
  try {
    const response = await adminLogout();

    if (response.success) {
      localStorage.removeItem("tiffinbox_admin");
      navigate("/admin/login", { replace: true });
    }
  } catch (error) {
    console.error(
      "Admin Logout Error:",
      error.response?.data || error.message
    );

    // Clear local admin data even if the API fails
    localStorage.removeItem("tiffinbox_admin");
    navigate("/admin/login", { replace: true });
  }
};
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          bg-[#153D2B] text-white transition-all duration-300
          ${collapsed ? "w-[88px]" : "w-[270px]"}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >

        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#153D2B]">
              <ShieldCheck size={24} />
            </div>

            {!collapsed && (
              <div className="whitespace-nowrap">
                <h1 className="text-xl font-bold tracking-wide">
                  TiffinBox
                </h1>
                <p className="text-[10px] font-semibold tracking-[2px] text-green-200">
                  SUPER ADMIN
                </p>
              </div>
            )}
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Search */}
        {!collapsed && (
          <div className="px-4 py-4">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3">
              <Search size={17} className="shrink-0 text-green-200" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-green-100/60"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-5">
          {filteredNavigation.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-bold tracking-[1.5px] text-green-200/60">
                  {section.title}
                </p>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      title={collapsed ? item.name : ""}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-white text-[#153D2B] shadow-lg"
                            : "text-green-50/80 hover:bg-white/10 hover:text-white"
                        } ${collapsed ? "justify-center" : ""}`
                      }
                    >
                      <Icon size={19} className="shrink-0" />

                      {!collapsed && (
                        <span className="whitespace-nowrap">
                          {item.name}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredNavigation.length === 0 && (
            <p className="px-3 py-5 text-center text-sm text-green-100/70">
              No menu items found.
            </p>
          )}
        </nav>

        {/* Sidebar Bottom */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="mb-2 hidden w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm text-green-100/80 hover:bg-white/10 lg:flex"
          >
            {collapsed ? (
              <ChevronRight size={19} />
            ) : (
              <>
                <ChevronLeft size={19} />
                Collapse Sidebar
              </>
            )}
          </button>

          <button
            onClick={handleLogout}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-200 hover:bg-red-500/15 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={19} />
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "lg:ml-[88px]" : "lg:ml-[270px]"
        }`}
      >

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
                {currentPage}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                TiffinBox / Super Admin / {currentPage}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">

            <button
              onClick={() => navigate("/admin/notifications")}
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            <Link
              to="/admin/support"
              className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 md:flex"
            >
              <Headset size={17} />
              Help
            </Link>

            <Link
              to="/admin/profile"
              className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-bold text-[#153D2B]">
                A
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Super Admin
                </p>
                <p className="text-[11px] text-slate-500">
                  Administrator
                </p>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-76px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}