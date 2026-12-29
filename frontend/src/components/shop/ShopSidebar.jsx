
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Store,
  Tags,
  Utensils,
  CalendarDays,
  ClipboardList,
  Users,
  CreditCard,
  Star,
  Settings,
  LogOut,
  ChefHat,
  Wallet,
  X,
  IndianRupee,
} from "lucide-react";

import { logoutUser } from "../../api/authApi";
import axiosInstance from "../../api/axiosInstance";

export default function ShopSidebar({ open, onClose }) {
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [shopId, setShopId] = useState(
    () => localStorage.getItem("shopId") || ""
  );
  const [shopLoading, setShopLoading] = useState(true);

  // ==========================================
  // FETCH SHOP ID
  // GET /api/shop/my-shops
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const fetchMyShop = async () => {
      try {
        setShopLoading(true);

        const response = await axiosInstance.get("/shop/my-shops");
        const data = response.data;

        const shops =
          data?.shops ??
          data?.myShops ??
          data?.data?.shops ??
          data?.data ??
          [];

        let shop = null;

        if (Array.isArray(shops)) {
          shop = shops[0] || null;
        } else if (shops && typeof shops === "object") {
          shop = shops;
        }

        shop =
          shop ||
          data?.shop ||
          data?.data?.shop ||
          null;

        const id =
          shop?._id ||
          shop?.id ||
          data?.shopId ||
          data?.data?.shopId ||
          "";

        if (isMounted) {
          if (id) {
            setShopId(String(id));
            localStorage.setItem("shopId", String(id));
          } else {
            setShopId("");
            localStorage.removeItem("shopId");
            console.error("Shop ID missing in API response:", data);
          }

          console.log("Sidebar Shop ID:", id);
          console.log("Sidebar Shop Details:", shop);
        }
      } catch (error) {
        console.error(
          "FETCH SIDEBAR SHOP ERROR:",
          error.response?.data || error
        );

        if (isMounted) {
          setShopId("");
          localStorage.removeItem("shopId");
        }
      } finally {
        if (isMounted) {
          setShopLoading(false);
        }
      }
    };

    fetchMyShop();

    return () => {
      isMounted = false;
    };
  }, []);

  // ==========================================
  // SIDEBAR MENU ITEMS
  // ==========================================

  const menuItems = [
    {
      title: "Dashboard",
      path: "/owner/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "My Shop",
      path: shopId ? `/owner/shop-profile/${shopId}` : "#",
      icon: Store,
      disabled: !shopId || shopLoading,
    },
    {
      title: "Categories",
      path: "/owner/categories",
      icon: Tags,
    },
    {
      title: "Food Items",
      path: "/owner/menu",
      icon: Utensils,
    },
    {
      title: "Daily Menu",
      path: "/owner/daily-menu",
      icon: CalendarDays,
    },
    {
      title: "Pricing & Meal Plans",
      path: "/owner/plans",
      icon: IndianRupee,
    },
    {
      title: "Orders",
      path: "/owner/orders",
      icon: ClipboardList,
    },
    {
      title: "Subscriptions",
      path: "/owner/subscriptions",
      icon: CreditCard,
    },
    {
      title: "Customers",
      path: "/owner/customers",
      icon: Users,
    },
    {
      title: "Reviews",
      path: "/owner/reviews",
      icon: Star,
    },
    {
      title: "Earnings",
      path: "/owner/earnings",
      icon: Wallet,
    },
    {
      title: "Settings",
      path: "/owner/settings",
      icon: Settings,
    },
  ];

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      await logoutUser();

      localStorage.removeItem("tiffinbox_user");
      localStorage.removeItem("tiffinbox_token");
      localStorage.removeItem("shopId");

      setShopId("");

      navigate("/owner/login", { replace: true });
    } catch (error) {
      console.error(
        "Logout failed:",
        error.response?.data || error
      );
    } finally {
      setLoggingOut(false);
    }
  };

  // ==========================================
  // JSX
  // ==========================================

  return (
    <>
      {/* Mobile Overlay */}

      {open && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}

        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-white">
              <ChefHat size={22} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-gray-900">
                Tiffin<span className="text-green-700">Box</span>
              </h1>

              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Kitchen Partner
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Workspace Heading */}

        <div className="px-5 pb-2 pt-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Workspace
          </p>
        </div>

        {/* Navigation */}

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
          {menuItems.map(({ title, path, icon: Icon, disabled }) => (
            <NavLink
              key={title}
              to={path}
              onClick={(event) => {
                if (disabled) {
                  event.preventDefault();
                  return;
                }

                onClose?.();
              }}
              aria-disabled={disabled}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  disabled
                    ? "cursor-not-allowed text-gray-300"
                    : isActive
                    ? "bg-green-50 text-green-800"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <Icon size={19} />

              {title}

              {title === "My Shop" && shopLoading && (
                <span className="ml-auto text-[10px] text-gray-400">
                  Loading...
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Shop Owner Details and Logout */}

        <div className="border-t border-gray-100 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
              K
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-gray-800">
                Kitchen Owner
              </p>

              <p className="text-xs text-gray-400">
                Partner account
              </p>
            </div>
          </div>

          {/* Logout Button */}

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={18} />

            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>
    </>
  );
}
