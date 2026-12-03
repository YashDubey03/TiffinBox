
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, Bell, Search } from "lucide-react";
import ShopSidebar from "../components/shop/ShopSidebar";

const pageNames = {
  "/owner/dashboard": "Dashboard",
  "/owner/shop-profile": "My Shop",
};

export default function ShopLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const pageTitle = pageNames[location.pathname] || "Shop Management";

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <ShopSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-gray-900">{pageTitle}</h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Manage your TiffinBox kitchen
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 md:flex">
              <Search size={16} className="text-gray-400" />
              <input
                placeholder="Search..."
                className="w-36 text-sm outline-none"
              />
            </div>

            <button
              className="relative rounded-xl border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
              K
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1500px] p-4 sm:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
